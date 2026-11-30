<?php
/**
 * Deploys without FTP.
 *
 * GitHub builds the website, then sends ONLY the files that changed to this
 * WordPress (it lives on the same hosting as the website), which writes
 * them into the website folder. 20i's FTP lock never gets in the way and no
 * FTP password leaves the server.
 *
 * Flow (scripts/deploy-to-wordpress.mjs in the website repository):
 *   GET  /webnex/v1/deploy/manifest            what is on the server now
 *   POST /webnex/v1/deploy/start               open an upload
 *   POST /webnex/v1/deploy/part?id=..&n=..     zip of changed files, in parts
 *   POST /webnex/v1/deploy/finish              unpack in time-boxed steps,
 *                                              repeated until "done"
 * Every call needs the header X-Webnex-Deploy-Key (Settings → Webnex Headless).
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/* ------------------------------------------------------------------ */
/* Settings helpers                                                     */
/* ------------------------------------------------------------------ */

function webnex_deploy_key() {
	if ( defined( 'WEBNEX_DEPLOY_KEY' ) && WEBNEX_DEPLOY_KEY ) {
		return (string) WEBNEX_DEPLOY_KEY;
	}
	$key = get_option( 'webnex_deploy_key' );
	if ( ! $key ) {
		$key = 'wnx_' . wp_generate_password( 48, false, false );
		update_option( 'webnex_deploy_key', $key, false );
	}
	return $key;
}

function webnex_deploy_regenerate_key() {
	delete_option( 'webnex_deploy_key' );
	return webnex_deploy_key();
}

/** Absolute path of the website folder (no trailing slash), or ''. */
function webnex_site_dir() {
	$dir = defined( 'WEBNEX_SITE_DIR' ) ? WEBNEX_SITE_DIR : get_option( 'webnex_site_dir', '' );
	$dir = untrailingslashit( wp_normalize_path( trim( (string) $dir ) ) );
	return $dir;
}

/** Problems with the website folder, or '' when it is usable. */
function webnex_site_dir_problem( $dir = null ) {
	$dir = null === $dir ? webnex_site_dir() : $dir;
	if ( '' === $dir ) {
		return 'The website folder is not set.';
	}
	if ( ! is_dir( $dir ) ) {
		return 'This folder does not exist on the server: ' . $dir;
	}
	if ( ! wp_is_writable( $dir ) ) {
		return 'WordPress cannot write to this folder: ' . $dir;
	}
	$wp_root = untrailingslashit( wp_normalize_path( ABSPATH ) );
	if ( $dir === $wp_root || 0 === strpos( $wp_root . '/', $dir . '/' ) && file_exists( $dir . '/wp-config.php' ) ) {
		return 'That is the WordPress folder itself. Choose the website folder (the one with the site\'s index.html).';
	}
	return '';
}

/**
 * Folders near this WordPress that look like the website (an index.html and
 * a _next folder), to suggest on the settings screen.
 */
function webnex_detect_site_dirs() {
	$found = array();
	$start = untrailingslashit( wp_normalize_path( ABSPATH ) );
	$roots = array();
	$dir   = $start;
	for ( $i = 0; $i < 4; $i++ ) {
		$dir = dirname( $dir );
		if ( ! $dir || '/' === $dir || '.' === $dir ) {
			break;
		}
		$roots[] = $dir;
	}
	foreach ( $roots as $root ) {
		$candidates = array_merge( array( $root ), (array) glob( $root . '/*', GLOB_ONLYDIR ), (array) glob( $root . '/*/*', GLOB_ONLYDIR ) );
		foreach ( $candidates as $candidate ) {
			$candidate = wp_normalize_path( $candidate );
			if ( isset( $found[ $candidate ] ) || 0 === strpos( $candidate . '/', $start . '/' ) ) {
				continue;
			}
			if ( is_file( $candidate . '/index.html' ) && is_dir( $candidate . '/_next' ) ) {
				$found[ $candidate ] = true;
			}
		}
		if ( count( $found ) >= 5 ) {
			break;
		}
	}
	return array_keys( $found );
}

/** Private working folder for uploads in progress. */
function webnex_deploy_work_dir() {
	$uploads = wp_upload_dir( null, false );
	$dir     = trailingslashit( wp_normalize_path( $uploads['basedir'] ) ) . 'webnex-deploy';
	if ( ! is_dir( $dir ) ) {
		wp_mkdir_p( $dir );
	}
	if ( ! file_exists( $dir . '/.htaccess' ) ) {
		file_put_contents( $dir . '/.htaccess', "Require all denied\nDeny from all\n" ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		file_put_contents( $dir . '/index.html', '' ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	}
	return $dir;
}

/* ------------------------------------------------------------------ */
/* Manifest: what is deployed (path => md5)                            */
/* ------------------------------------------------------------------ */

function webnex_manifest_file() {
	return webnex_deploy_work_dir() . '/manifest.json';
}

/**
 * @return array{files: array<string,string>, tracked: bool}
 */
function webnex_read_manifest() {
	$file = webnex_manifest_file();
	if ( is_file( $file ) ) {
		$data = json_decode( (string) file_get_contents( $file ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		if ( is_array( $data ) && isset( $data['files'] ) && is_array( $data['files'] ) && webnex_site_dir() === ( $data['dir'] ?? '' ) ) {
			return array(
				'files'   => $data['files'],
				'tracked' => ! empty( $data['tracked'] ),
			);
		}
	}
	// First deploy: hash what is already there (uploaded by FTP before).
	return array(
		'files'   => webnex_scan_site_dir(),
		'tracked' => false,
	);
}

function webnex_write_manifest( $files ) {
	file_put_contents( // phpcs:ignore WordPress.WP.AlternativeFunctions
		webnex_manifest_file(),
		wp_json_encode(
			array(
				'dir'     => webnex_site_dir(),
				'tracked' => true,
				'time'    => time(),
				'files'   => $files,
			)
		)
	);
}

/** md5 of every website file already in the folder (skips server files). */
function webnex_scan_site_dir() {
	$dir   = webnex_site_dir();
	$files = array();
	if ( webnex_site_dir_problem( $dir ) ) {
		return $files;
	}
	$iterator = new RecursiveIteratorIterator(
		new RecursiveCallbackFilterIterator(
			new RecursiveDirectoryIterator( $dir, FilesystemIterator::SKIP_DOTS ),
			function ( $current ) {
				$name = $current->getFilename();
				if ( $current->isDir() ) {
					// Never look inside other apps (e.g. a WordPress install) or server folders.
					return ! in_array( $name, array( 'cgi-bin', '.well-known', 'wp-admin', 'wp-content', 'wp-includes' ), true )
						&& ! file_exists( $current->getPathname() . '/wp-config.php' );
				}
				return ! webnex_deploy_blocked_name( $name );
			}
		)
	);
	$base = strlen( $dir ) + 1;
	foreach ( $iterator as $file ) {
		if ( $file->isFile() ) {
			$files[ substr( wp_normalize_path( $file->getPathname() ), $base ) ] = md5_file( $file->getPathname() );
		}
	}
	return $files;
}

/** Files the deploy may never write or delete (server config, code). */
function webnex_deploy_blocked_name( $name ) {
	$lower = strtolower( $name );
	if ( in_array( $lower, array( '.htaccess', '.htpasswd', '.user.ini', 'php.ini', 'web.config' ), true ) ) {
		return true;
	}
	return (bool) preg_match( '/\.(php\d?|phtml|phar|pht|cgi|pl|py|sh|asp|aspx|jsp)$/i', $lower );
}

/** A safe relative path inside the website folder, or null. */
function webnex_deploy_safe_path( $path ) {
	$path = str_replace( '\\', '/', (string) $path );
	if ( '' === $path || false !== strpos( $path, "\0" ) || '/' === $path[0] || preg_match( '#^[a-z]:#i', $path ) ) {
		return null;
	}
	$parts = explode( '/', $path );
	foreach ( $parts as $part ) {
		if ( '' === $part || '.' === $part || '..' === $part ) {
			return null;
		}
	}
	if ( webnex_deploy_blocked_name( end( $parts ) ) ) {
		return null;
	}
	return $path;
}

/* ------------------------------------------------------------------ */
/* REST endpoints                                                       */
/* ------------------------------------------------------------------ */

function webnex_deploy_permission( WP_REST_Request $request ) {
	$sent = (string) $request->get_header( 'x-webnex-deploy-key' );
	if ( '' === $sent || ! hash_equals( webnex_deploy_key(), $sent ) ) {
		return new WP_Error( 'webnex_bad_key', 'Wrong or missing deploy key.', array( 'status' => 401 ) );
	}
	$problem = webnex_site_dir_problem();
	if ( $problem ) {
		return new WP_Error( 'webnex_site_dir', $problem . ' Fix it in Settings → Webnex Headless.', array( 'status' => 409 ) );
	}
	if ( ! class_exists( 'ZipArchive' ) ) {
		return new WP_Error( 'webnex_no_zip', 'PHP\'s Zip extension is not enabled on this server.', array( 'status' => 500 ) );
	}
	return true;
}

add_action(
	'rest_api_init',
	function () {
		$common = array( 'permission_callback' => 'webnex_deploy_permission' );

		register_rest_route(
			'webnex/v1',
			'/deploy/manifest',
			$common + array(
				'methods'  => 'GET',
				'callback' => function () {
					return rest_ensure_response( webnex_read_manifest() );
				},
			)
		);

		register_rest_route(
			'webnex/v1',
			'/deploy/start',
			$common + array(
				'methods'  => 'POST',
				'callback' => 'webnex_deploy_start',
			)
		);

		register_rest_route(
			'webnex/v1',
			'/deploy/part',
			$common + array(
				'methods'  => 'POST',
				'callback' => 'webnex_deploy_part',
			)
		);

		register_rest_route(
			'webnex/v1',
			'/deploy/finish',
			$common + array(
				'methods'  => 'POST',
				'callback' => 'webnex_deploy_finish',
			)
		);
	}
);

function webnex_deploy_id_dir( $id ) {
	if ( ! is_string( $id ) || ! preg_match( '/^[A-Za-z0-9_-]{6,64}$/', $id ) ) {
		return null;
	}
	return webnex_deploy_work_dir() . '/' . $id;
}

function webnex_deploy_cleanup_old() {
	foreach ( (array) glob( webnex_deploy_work_dir() . '/*', GLOB_ONLYDIR ) as $old ) {
		if ( filemtime( $old ) < time() - DAY_IN_SECONDS ) {
			webnex_rmdir( $old );
		}
	}
}

function webnex_rmdir( $dir ) {
	if ( ! is_dir( $dir ) ) {
		return;
	}
	$items = new RecursiveIteratorIterator(
		new RecursiveDirectoryIterator( $dir, FilesystemIterator::SKIP_DOTS ),
		RecursiveIteratorIterator::CHILD_FIRST
	);
	foreach ( $items as $item ) {
		$item->isDir() ? @rmdir( $item->getPathname() ) : @unlink( $item->getPathname() ); // phpcs:ignore
	}
	@rmdir( $dir ); // phpcs:ignore
}

function webnex_deploy_start( WP_REST_Request $request ) {
	webnex_deploy_cleanup_old();
	$params = $request->get_json_params();
	$dir    = webnex_deploy_id_dir( isset( $params['id'] ) ? $params['id'] : '' );
	if ( ! $dir ) {
		return new WP_Error( 'webnex_bad_id', 'Bad upload id.', array( 'status' => 400 ) );
	}
	webnex_rmdir( $dir );
	wp_mkdir_p( $dir );
	$state = array(
		'parts'    => max( 0, (int) ( $params['parts'] ?? 0 ) ),
		'sha256'   => preg_replace( '/[^a-f0-9]/', '', strtolower( (string) ( $params['sha256'] ?? '' ) ) ),
		'reason'   => mb_substr( sanitize_text_field( (string) ( $params['reason'] ?? '' ) ), 0, 200 ),
		'phase'    => 'upload',
		'index'    => 0,
		'started'  => time(),
		'written'  => 0,
		'deleted'  => 0,
		'rejected' => array(),
	);
	file_put_contents( $dir . '/state.json', wp_json_encode( $state ) ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	return rest_ensure_response( array( 'ok' => true ) );
}

function webnex_deploy_part( WP_REST_Request $request ) {
	$dir = webnex_deploy_id_dir( $request->get_param( 'id' ) );
	$n   = (int) $request->get_param( 'n' );
	if ( ! $dir || ! is_dir( $dir ) ) {
		return new WP_Error( 'webnex_bad_id', 'Unknown upload id. Call /deploy/start first.', array( 'status' => 400 ) );
	}
	$body = $request->get_body();
	if ( '' === $body ) {
		return new WP_Error( 'webnex_empty', 'Empty part. The server may limit upload size (post_max_size).', array( 'status' => 400 ) );
	}
	file_put_contents( sprintf( '%s/part-%05d', $dir, $n ), $body ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	return rest_ensure_response(
		array(
			'ok'    => true,
			'n'     => $n,
			'bytes' => strlen( $body ),
		)
	);
}

/**
 * Unpacks in steps of ~20 seconds; the caller repeats until done = true.
 * Body: { id, manifest: {path: md5}, delete: [paths] } (manifest/delete are
 * only read on the first call and kept in the upload folder).
 */
function webnex_deploy_finish( WP_REST_Request $request ) {
	$params = $request->get_json_params();
	$dir    = webnex_deploy_id_dir( isset( $params['id'] ) ? $params['id'] : '' );
	if ( ! $dir || ! is_file( $dir . '/state.json' ) ) {
		return new WP_Error( 'webnex_bad_id', 'Unknown upload id.', array( 'status' => 400 ) );
	}
	@set_time_limit( 120 ); // phpcs:ignore
	$deadline = microtime( true ) + 20;
	$state    = json_decode( (string) file_get_contents( $dir . '/state.json' ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	$site     = webnex_site_dir();
	$zip_file = $dir . '/changes.zip';

	if ( 'upload' === $state['phase'] ) {
		if ( ! empty( $params['manifest'] ) && is_array( $params['manifest'] ) ) {
			file_put_contents( $dir . '/manifest.json', wp_json_encode( $params['manifest'] ) ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		}
		file_put_contents( $dir . '/delete.json', wp_json_encode( array_values( (array) ( $params['delete'] ?? array() ) ) ) ); // phpcs:ignore WordPress.WP.AlternativeFunctions

		// Join the parts into one zip and check it arrived complete.
		if ( $state['parts'] > 0 ) {
			$out = fopen( $zip_file, 'wb' ); // phpcs:ignore WordPress.WP.AlternativeFunctions
			for ( $n = 0; $n < $state['parts']; $n++ ) {
				$part = sprintf( '%s/part-%05d', $dir, $n );
				if ( ! is_file( $part ) ) {
					fclose( $out ); // phpcs:ignore WordPress.WP.AlternativeFunctions
					return new WP_Error( 'webnex_missing_part', 'Part ' . $n . ' never arrived.', array( 'status' => 400 ) );
				}
				$in = fopen( $part, 'rb' ); // phpcs:ignore WordPress.WP.AlternativeFunctions
				stream_copy_to_stream( $in, $out );
				fclose( $in ); // phpcs:ignore WordPress.WP.AlternativeFunctions
				unlink( $part ); // phpcs:ignore WordPress.WP.AlternativeFunctions
			}
			fclose( $out ); // phpcs:ignore WordPress.WP.AlternativeFunctions
			if ( $state['sha256'] && hash_file( 'sha256', $zip_file ) !== $state['sha256'] ) {
				return new WP_Error( 'webnex_corrupt', 'The upload arrived damaged (checksum mismatch). Run the deploy again.', array( 'status' => 400 ) );
			}
		}
		$state['phase'] = 'extract';
	}

	if ( 'extract' === $state['phase'] ) {
		if ( is_file( $zip_file ) ) {
			$zip = new ZipArchive();
			if ( true !== $zip->open( $zip_file ) ) {
				return new WP_Error( 'webnex_bad_zip', 'Could not open the uploaded zip.', array( 'status' => 400 ) );
			}
			$count = $zip->numFiles;
			while ( $state['index'] < $count && microtime( true ) < $deadline ) {
				$i    = $state['index']++;
				$name = $zip->getNameIndex( $i );
				if ( '/' === substr( $name, -1 ) ) {
					continue; // Folder entry.
				}
				$rel = webnex_deploy_safe_path( $name );
				if ( null === $rel ) {
					$state['rejected'][] = mb_substr( $name, 0, 200 );
					continue;
				}
				$target = $site . '/' . $rel;
				wp_mkdir_p( dirname( $target ) );
				$tmp = $target . '.wnx-tmp';
				$in  = $zip->getStream( $name );
				$out = fopen( $tmp, 'wb' ); // phpcs:ignore WordPress.WP.AlternativeFunctions
				if ( ! $in || ! $out ) {
					return new WP_Error( 'webnex_write', 'Could not write ' . $rel, array( 'status' => 500 ) );
				}
				stream_copy_to_stream( $in, $out );
				fclose( $in ); // phpcs:ignore WordPress.WP.AlternativeFunctions
				fclose( $out ); // phpcs:ignore WordPress.WP.AlternativeFunctions
				@chmod( $tmp, 0644 ); // phpcs:ignore
				rename( $tmp, $target ); // Atomic swap: visitors never see half a file.
				$state['written']++;
			}
			$zip->close();
			if ( $state['index'] < $count ) {
				file_put_contents( $dir . '/state.json', wp_json_encode( $state ) ); // phpcs:ignore WordPress.WP.AlternativeFunctions
				return rest_ensure_response(
					array(
						'done'     => false,
						'phase'    => 'extract',
						'progress' => $state['index'] . '/' . $count,
					)
				);
			}
		}
		$state['phase'] = 'delete';
	}

	if ( 'delete' === $state['phase'] ) {
		$delete = json_decode( (string) @file_get_contents( $dir . '/delete.json' ), true ); // phpcs:ignore
		foreach ( (array) $delete as $path ) {
			$rel = webnex_deploy_safe_path( $path );
			if ( null !== $rel && is_file( $site . '/' . $rel ) ) {
				@unlink( $site . '/' . $rel ); // phpcs:ignore
				$state['deleted']++;
				// Remove folders left empty.
				$parent = dirname( $site . '/' . $rel );
				while ( $parent !== $site && is_dir( $parent ) && 2 === count( (array) scandir( $parent ) ) ) {
					@rmdir( $parent ); // phpcs:ignore
					$parent = dirname( $parent );
				}
			}
		}
		$manifest = json_decode( (string) @file_get_contents( $dir . '/manifest.json' ), true ); // phpcs:ignore
		if ( is_array( $manifest ) ) {
			webnex_write_manifest( $manifest );
		}
		$summary = sprintf(
			'%d files updated, %d removed in %ds%s.',
			$state['written'],
			$state['deleted'],
			time() - $state['started'],
			$state['rejected'] ? ', ' . count( $state['rejected'] ) . ' blocked for safety' : ''
		);
		update_option(
			'webnex_last_deploy',
			array(
				'time'    => time(),
				'ok'      => true,
				'reason'  => $state['reason'],
				'message' => $summary,
			),
			false
		);
		webnex_rmdir( $dir );
		delete_transient( 'webnex_content_schema' ); // New sections appear in the page fields.
		return rest_ensure_response(
			array(
				'done'     => true,
				'summary'  => $summary,
				'rejected' => $state['rejected'],
			)
		);
	}

	return new WP_Error( 'webnex_state', 'Unexpected deploy state.', array( 'status' => 500 ) );
}

/* ------------------------------------------------------------------ */
/* Settings screen actions                                              */
/* ------------------------------------------------------------------ */

function webnex_handle_deploy_settings() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'You are not allowed to do this.' );
	}
	check_admin_referer( 'webnex_deploy_settings' );

	if ( ! empty( $_POST['webnex_regenerate_key'] ) ) {
		webnex_deploy_regenerate_key();
		$notice = 'key';
	} else {
		$dir = isset( $_POST['webnex_site_dir'] ) ? sanitize_text_field( wp_unslash( $_POST['webnex_site_dir'] ) ) : '';
		update_option( 'webnex_site_dir', untrailingslashit( wp_normalize_path( $dir ) ), false );
		$notice = webnex_site_dir_problem() ? 'dir-bad' : 'dir-ok';
	}
	wp_safe_redirect( admin_url( 'options-general.php?page=webnex-headless&webnex_deploy=' . $notice . '#webnex-deploy' ) );
	exit;
}
add_action( 'admin_post_webnex_deploy_settings', 'webnex_handle_deploy_settings' );

/** The "Deploy" box on Settings → Webnex Headless. */
function webnex_render_deploy_box() {
	$dir       = webnex_site_dir();
	$problem   = webnex_site_dir_problem();
	$detected  = webnex_detect_site_dirs();
	$last      = get_option( 'webnex_last_deploy' );
	$zip_ready = class_exists( 'ZipArchive' );
	?>
	<h2 id="webnex-deploy" style="margin-top:2em">Publishing the website (no FTP)</h2>
	<p>GitHub builds the website and sends the changed files here; WordPress writes them into the website folder on this hosting.</p>
	<?php
	if ( ! empty( $_GET['webnex_deploy'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
		$map = array(
			'key'     => array( 'success', 'New deploy key created. Update the WEBNEX_DEPLOY_KEY secret on GitHub.' ),
			'dir-ok'  => array( 'success', 'Website folder saved.' ),
			'dir-bad' => array( 'error', 'Saved, but: ' . $problem ),
		);
		$key = sanitize_key( wp_unslash( $_GET['webnex_deploy'] ) ); // phpcs:ignore WordPress.Security.NonceVerification
		if ( isset( $map[ $key ] ) ) {
			printf( '<div class="notice notice-%s"><p>%s</p></div>', esc_attr( $map[ $key ][0] ), esc_html( $map[ $key ][1] ) );
		}
	}
	?>
	<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
		<?php wp_nonce_field( 'webnex_deploy_settings' ); ?>
		<input type="hidden" name="action" value="webnex_deploy_settings">
		<table class="form-table" role="presentation">
			<tr>
				<th scope="row"><label for="webnex_site_dir">Website folder</label></th>
				<td>
					<?php if ( defined( 'WEBNEX_SITE_DIR' ) ) : ?>
						<code><?php echo esc_html( $dir ); ?></code> <span class="description">(set in wp-config.php)</span>
					<?php else : ?>
						<input type="text" class="large-text code" id="webnex_site_dir" name="webnex_site_dir" value="<?php echo esc_attr( $dir ); ?>" placeholder="/home/…/public_html/webnexdesigns">
					<?php endif; ?>
					<p class="description">The folder on this server that holds the live website's <code>index.html</code>.
						<?php if ( $problem ) : ?>
							<br><span style="color:#d63638"><?php echo esc_html( $problem ); ?></span>
						<?php else : ?>
							<br><span style="color:#00a32a">✔ Found and writable.</span>
						<?php endif; ?>
					</p>
					<?php if ( $detected ) : ?>
						<p class="description">Looks like the website: <?php echo implode( ', ', array_map( function ( $d ) { return '<code style="cursor:pointer" onclick="document.getElementById(\'webnex_site_dir\').value=this.textContent">' . esc_html( $d ) . '</code>'; }, $detected ) ); // phpcs:ignore ?> (click to use)</p>
					<?php endif; ?>
					<p class="description">WordPress folder, for reference: <code><?php echo esc_html( untrailingslashit( wp_normalize_path( ABSPATH ) ) ); ?></code></p>
				</td>
			</tr>
			<tr>
				<th scope="row">Deploy key</th>
				<td>
					<?php if ( defined( 'WEBNEX_DEPLOY_KEY' ) ) : ?>
						<code>••••••••</code> <span class="description">(set in wp-config.php)</span>
					<?php else : ?>
						<input type="text" class="large-text code" readonly value="<?php echo esc_attr( webnex_deploy_key() ); ?>" onclick="this.select()">
						<p class="description">Copy this into a GitHub secret named <code>WEBNEX_DEPLOY_KEY</code>. Keep it private: it allows publishing files to the website.</p>
					<?php endif; ?>
				</td>
			</tr>
			<tr>
				<th scope="row">Server check</th>
				<td><?php echo $zip_ready ? '<span style="color:#00a32a">✔ PHP Zip is available.</span>' : '<span style="color:#d63638">✖ PHP Zip extension is missing. Enable "zip" in your hosting\'s PHP settings.</span>'; ?></td>
			</tr>
		</table>
		<p>
			<?php submit_button( 'Save website folder', 'primary', 'submit', false ); ?>
			<?php if ( ! defined( 'WEBNEX_DEPLOY_KEY' ) ) : ?>
				<button type="submit" name="webnex_regenerate_key" value="1" class="button" onclick="return confirm('Create a new key? The old one stops working until you update GitHub.')">Create a new key</button>
			<?php endif; ?>
		</p>
	</form>
	<p>
		<?php if ( is_array( $last ) && ! empty( $last['time'] ) ) : ?>
			Last publish: <strong><?php echo esc_html( human_time_diff( $last['time'] ) ); ?> ago</strong> — <?php echo esc_html( $last['message'] ); ?>
		<?php else : ?>
			Nothing has been published through WordPress yet.
		<?php endif; ?>
	</p>
	<?php
}
