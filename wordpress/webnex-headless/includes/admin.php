<?php
/**
 * Settings → Webnex Headless: setup checklist, settings, manual rebuild and
 * the content import.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action(
	'admin_menu',
	function () {
		add_options_page( 'Webnex Headless', 'Webnex Headless', 'manage_options', 'webnex-headless', 'webnex_render_settings_page' );
	}
);

add_filter(
	'plugin_action_links_' . plugin_basename( WEBNEX_HEADLESS_FILE ),
	function ( $links ) {
		array_unshift( $links, '<a href="' . esc_url( admin_url( 'options-general.php?page=webnex-headless' ) ) . '">Settings</a>' );
		return $links;
	}
);

add_action(
	'admin_init',
	function () {
		register_setting(
			'webnex_headless',
			'webnex_headless',
			array(
				'type'              => 'array',
				'sanitize_callback' => 'webnex_sanitize_settings',
				'default'           => array(),
			)
		);
	}
);

function webnex_sanitize_settings( $input ) {
	$old   = get_option( 'webnex_headless', array() );
	$old   = is_array( $old ) ? $old : array();
	$input = is_array( $input ) ? $input : array();
	$clean = array();

	$clean['site_url']         = isset( $input['site_url'] ) ? esc_url_raw( untrailingslashit( trim( $input['site_url'] ) ) ) : '';
	$clean['github_repo']      = isset( $input['github_repo'] ) ? sanitize_text_field( $input['github_repo'] ) : '';
	$clean['forms_to']         = isset( $input['forms_to'] ) ? implode( ',', array_filter( array_map( 'sanitize_email', explode( ',', (string) $input['forms_to'] ) ) ) ) : '';
	$clean['auto_rebuild']     = empty( $input['auto_rebuild'] ) ? '0' : '1';
	$clean['redirect_frontend'] = empty( $input['redirect_frontend'] ) ? '0' : '1';

	// Secret fields: an empty box keeps the saved value.
	foreach ( array( 'github_token', 'recaptcha_secret' ) as $secret ) {
		$value = isset( $input[ $secret ] ) ? trim( (string) $input[ $secret ] ) : '';
		if ( ! empty( $input[ $secret . '_clear' ] ) ) {
			$clean[ $secret ] = '';
		} elseif ( '' === $value ) {
			$clean[ $secret ] = isset( $old[ $secret ] ) ? $old[ $secret ] : '';
		} else {
			$clean[ $secret ] = sanitize_text_field( $value );
		}
	}
	return $clean;
}

/** Setup checklist rows: [ok?, label, help]. */
function webnex_setup_checks() {
	$checks = array();

	$checks[] = array(
		defined( 'WPSEO_VERSION' ),
		'Yoast SEO is active',
		'Install and activate "Yoast SEO" (Plugins → Add New). It provides the SEO title, description, social image and schema for every page.',
	);
	$checks[] = array(
		function_exists( 'acf_add_local_field_group' ),
		'Secure Custom Fields is active',
		'Install and activate "Secure Custom Fields" (free, by WordPress.org). It adds the FAQ boxes to pages.',
	);
	$checks[] = array(
		'1' === (string) get_option( 'blog_public' ),
		'Search engine visibility is on',
		'Settings → Reading: untick "Discourage search engines". When ticked, Yoast marks every page "noindex" and the live website would copy that. (This WordPress itself is hidden from Google by the redirect anyway.)',
	);
	$checks[] = array(
		'/blog/%postname%/' === get_option( 'permalink_structure' ),
		'Permalinks are /blog/%postname%/',
		'Run the import below, or set Settings → Permalinks → Custom structure to /blog/%postname%/.',
	);
	$checks[] = array(
		'page' === get_option( 'show_on_front' ) && (int) get_option( 'page_on_front' ),
		'A static homepage is set',
		'Run the import below, or choose the "Home" page in Settings → Reading.',
	);
	$checks[] = array(
		webnex_rebuild_configured(),
		'GitHub is connected (automatic rebuilds)',
		'Fill in the GitHub repository and access token below.',
	);
	$checks[] = array(
		'' === webnex_site_dir_problem() && class_exists( 'ZipArchive' ),
		'Website folder is set (publishing without FTP)',
		'Set the website folder under "Publishing the website" below, and add the deploy key to GitHub.',
	);
	$checks[] = array(
		function_exists( 'wp_mail_smtp' ) || defined( 'WPMS_PLUGIN_VER' ) || has_action( 'phpmailer_init' ),
		'Email sending is set up (recommended)',
		'Install "WP Mail SMTP" and connect your info@ mailbox so form emails reach your inbox instead of spam.',
	);
	return $checks;
}

function webnex_render_field( $key, $label, $type, $help = '', $placeholder = '' ) {
	$options  = get_option( 'webnex_headless', array() );
	$options  = is_array( $options ) ? $options : array();
	$constant = webnex_setting_is_constant( $key );
	$value    = isset( $options[ $key ] ) ? $options[ $key ] : '';
	$id       = 'webnex_' . $key;

	echo '<tr><th scope="row"><label for="' . esc_attr( $id ) . '">' . esc_html( $label ) . '</label></th><td>';
	if ( $constant ) {
		echo '<code>' . ( 'password' === $type ? '••••••••' : esc_html( webnex_setting( $key ) ) ) . '</code> <span class="description">(set in wp-config.php)</span>';
	} elseif ( 'checkbox' === $type ) {
		$checked = '' === $value ? '1' === webnex_setting_defaults()[ $key ] : '1' === $value;
		echo '<label><input type="checkbox" id="' . esc_attr( $id ) . '" name="webnex_headless[' . esc_attr( $key ) . ']" value="1" ' . checked( $checked, true, false ) . '> ' . esc_html( $help ) . '</label>';
		$help = '';
	} elseif ( 'password' === $type ) {
		echo '<input type="password" class="regular-text" id="' . esc_attr( $id ) . '" name="webnex_headless[' . esc_attr( $key ) . ']" value="" autocomplete="new-password" placeholder="' . esc_attr( $value ? 'Saved — leave empty to keep it' : $placeholder ) . '">';
		if ( $value ) {
			echo ' <label><input type="checkbox" name="webnex_headless[' . esc_attr( $key ) . '_clear]" value="1"> Remove</label>';
		}
	} else {
		echo '<input type="' . esc_attr( $type ) . '" class="regular-text" id="' . esc_attr( $id ) . '" name="webnex_headless[' . esc_attr( $key ) . ']" value="' . esc_attr( $value ) . '" placeholder="' . esc_attr( $placeholder ) . '">';
	}
	if ( $help ) {
		echo '<p class="description">' . wp_kses_post( $help ) . '</p>';
	}
	echo '</td></tr>';
}

function webnex_render_settings_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$last = get_option( 'webnex_last_rebuild' );
	?>
	<div class="wrap">
		<h1>Webnex Headless</h1>
		<p>This WordPress manages the content and SEO of <a href="<?php echo esc_url( webnex_site_url() ); ?>" target="_blank" rel="noopener"><?php echo esc_html( webnex_site_url() ); ?></a>. Edit pages and posts as usual; when you publish or update, the website rebuilds itself and the change is live in a few minutes.</p>

		<?php
		if ( ! empty( $_GET['webnex_imported'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
			$report = get_transient( 'webnex_import_report_' . get_current_user_id() );
			if ( is_wp_error( $report ) ) {
				echo '<div class="notice notice-error"><p>' . esc_html( $report->get_error_message() ) . '</p></div>';
			} elseif ( is_array( $report ) ) {
				echo '<div class="notice notice-success"><p><strong>Import finished.</strong></p><ul style="list-style:disc;padding-left:20px">';
				foreach ( $report as $row ) {
					echo '<li><code>' . esc_html( $row[0] ) . '</code> — ' . esc_html( $row[1] ) . '</li>';
				}
				echo '</ul></div>';
			}
		}
		?>

		<h2>Setup checklist</h2>
		<table class="widefat striped" style="max-width:900px">
			<tbody>
			<?php foreach ( webnex_setup_checks() as $check ) : ?>
				<tr>
					<td style="width:28px;font-size:18px"><?php echo $check[0] ? '<span style="color:#00a32a">✔</span>' : '<span style="color:#d63638">✖</span>'; ?></td>
					<td><strong><?php echo esc_html( $check[1] ); ?></strong><?php echo $check[0] ? '' : '<br><span class="description">' . esc_html( $check[2] ) . '</span>'; ?></td>
				</tr>
			<?php endforeach; ?>
			</tbody>
		</table>

		<h2 style="margin-top:2em">Website rebuild</h2>
		<p>
			<?php if ( is_array( $last ) && ! empty( $last['time'] ) ) : ?>
				Last signal: <strong><?php echo esc_html( human_time_diff( $last['time'] ) ); ?> ago</strong> —
				<?php echo esc_html( $last['reason'] ); ?> —
				<span style="color:<?php echo $last['ok'] ? '#00a32a' : '#d63638'; ?>"><?php echo esc_html( $last['message'] ); ?></span>
			<?php else : ?>
				No rebuild has been sent yet.
			<?php endif; ?>
		</p>
		<p>
			<a class="button button-primary" href="<?php echo esc_url( webnex_rebuild_url() ); ?>">Rebuild website now</a>
			<?php if ( webnex_github_repo() ) : ?>
				<a class="button" href="<?php echo esc_url( 'https://github.com/' . webnex_github_repo() . '/actions' ); ?>" target="_blank" rel="noopener">See build progress on GitHub</a>
			<?php endif; ?>
		</p>
		<p class="description">Use this after changing things that aren't a page or post (Yoast settings, menus, categories) or if an automatic rebuild failed.</p>

		<?php webnex_render_deploy_box(); ?>

		<h2 style="margin-top:2em">Settings</h2>
		<form method="post" action="options.php">
			<?php settings_fields( 'webnex_headless' ); ?>
			<table class="form-table" role="presentation">
				<?php
				webnex_render_field( 'site_url', 'Website address', 'url', 'The live website. WordPress\' own pages redirect here.', 'https://webnexdesigns.com' );
				webnex_render_field( 'github_repo', 'GitHub repository', 'text', 'The website repository, e.g. <code>safeerahmed100/webnex-headless</code>.', 'owner/repository' );
				webnex_render_field( 'github_token', 'GitHub access token', 'password', 'A fine-grained token with access to that one repository and <strong>Contents: Read and write</strong> permission.', 'github_pat_…' );
				webnex_render_field( 'auto_rebuild', 'Automatic rebuilds', 'checkbox', 'Rebuild the website when a page or post is published, updated or unpublished' );
				webnex_render_field( 'forms_to', 'Form emails go to', 'text', 'Where website form submissions are sent. Separate several addresses with commas. Default: the WordPress admin email.', get_option( 'admin_email' ) );
				webnex_render_field( 'recaptcha_secret', 'reCAPTCHA secret key', 'password', 'Optional. The v3 secret key that pairs with the site key the website uses. When set, spam submissions are blocked.' );
				webnex_render_field( 'redirect_frontend', 'Hide WordPress pages', 'checkbox', 'Redirect visitors of this WordPress to the same page on the website (recommended)' );
				?>
			</table>
			<?php submit_button( 'Save settings' ); ?>
		</form>

		<h2 style="margin-top:2em">Import the current website content</h2>
		<p>Creates a WordPress page for every page of the website (same addresses) and fills in everything the website shows today: each page's text, links, lists and heading levels, its Yoast SEO title and description and its FAQs, plus the header, footer and pop-ups (on the "Site-wide content" page). It also copies the Privacy, Terms and Cookies text and sets up the homepage, blog page and permalinks. Fields you already changed are kept.</p>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<?php wp_nonce_field( 'webnex_import' ); ?>
			<input type="hidden" name="action" value="webnex_import">
			<p><label><input type="checkbox" name="webnex_overwrite" value="1"> Overwrite SEO, FAQs and text I've already changed in WordPress</label></p>
			<?php submit_button( 'Import website content', 'secondary', 'submit', false ); ?>
		</form>
		<?php if ( get_option( 'webnex_import_pending' ) ) : ?>
			<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" style="margin-top:8px">
				<?php wp_nonce_field( 'webnex_import' ); ?>
				<input type="hidden" name="action" value="webnex_import_continue">
				<?php submit_button( 'Continue import', 'primary', 'submit', false ); ?>
				<span class="description">Some pages' content is still waiting to be filled in.</span>
			</form>
		<?php endif; ?>
	</div>
	<?php
}

/** Warn about the failed-email entries once on the dashboard. */
add_action(
	'admin_notices',
	function () {
		if ( ! current_user_can( 'edit_posts' ) ) {
			return;
		}
		$screen = get_current_screen();
		if ( ! $screen || 'dashboard' !== $screen->id ) {
			return;
		}
		$failed = get_posts(
			array(
				'post_type'      => 'webnex_form_entry',
				'post_status'    => 'private',
				'posts_per_page' => 1,
				'fields'         => 'ids',
				'date_query'     => array( array( 'after' => '7 days ago' ) ),
				'meta_key'       => '_webnex_email_sent', // phpcs:ignore WordPress.DB.SlowDBQuery
				'meta_value'     => '0', // phpcs:ignore WordPress.DB.SlowDBQuery
			)
		);
		if ( $failed ) {
			echo '<div class="notice notice-warning"><p><strong>Some website form emails failed to send this week.</strong> The submissions are saved under <a href="' . esc_url( admin_url( 'edit.php?post_type=webnex_form_entry' ) ) . '">Form entries</a>. Check your WP Mail SMTP settings.</p></div>';
		}
	}
);
