<?php
/**
 * One-click import of the content that is currently written in the website
 * code (seed-content.json, generated from the Next.js project):
 *
 * - creates one WordPress page per website page, with the same address
 *   (Home, About Us, Services → SEO, …) and the "Blog" page
 * - fills the Yoast SEO title and meta description of each page
 * - fills the FAQs of each page that has an FAQ section
 * - copies the text of the Privacy, Terms and Cookies pages
 * - sets Settings → Reading (static homepage + posts page) and the
 *   permalink structure /blog/%postname%/ so post addresses match the site
 *
 * Running it again is safe: existing pages and filled fields are kept unless
 * "overwrite" is ticked.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function webnex_load_seed() {
	$file = WEBNEX_HEADLESS_DIR . 'seed-content.json';
	if ( ! file_exists( $file ) ) {
		return new WP_Error( 'webnex_no_seed', 'seed-content.json is missing from the plugin folder.' );
	}
	$seed = json_decode( (string) file_get_contents( $file ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	if ( ! is_array( $seed ) || empty( $seed['pages'] ) ) {
		return new WP_Error( 'webnex_bad_seed', 'seed-content.json could not be read.' );
	}
	return $seed;
}

/** Finds the existing WordPress page for a website path ("/" = homepage). */
function webnex_find_page_for_path( $path ) {
	if ( '/' === $path ) {
		$front = (int) get_option( 'page_on_front' );
		if ( $front && get_post( $front ) ) {
			return get_post( $front );
		}
		$home = get_page_by_path( 'home', OBJECT, 'page' );
		return $home ? $home : null;
	}
	$page = get_page_by_path( ltrim( $path, '/' ), OBJECT, 'page' );
	return ( $page && 'trash' !== $page->post_status ) ? $page : null;
}

/**
 * @return array|WP_Error List of [path, what happened].
 */
function webnex_run_import( $overwrite = false ) {
	$seed = webnex_load_seed();
	if ( is_wp_error( $seed ) ) {
		return $seed;
	}

	$GLOBALS['webnex_importing'] = true;
	$report                      = array();
	$ids                         = array();

	foreach ( $seed['pages'] as $entry ) {
		$path  = isset( $entry['path'] ) ? (string) $entry['path'] : '';
		$title = isset( $entry['title'] ) ? (string) $entry['title'] : '';
		if ( '' === $path || '' === $title ) {
			continue;
		}

		$meta = array();
		if ( ! empty( $entry['seo']['title'] ) ) {
			$meta['_yoast_wpseo_title'] = $entry['seo']['title'];
		}
		if ( ! empty( $entry['seo']['description'] ) ) {
			$meta['_yoast_wpseo_metadesc'] = $entry['seo']['description'];
		}
		$faq_meta = webnex_faq_meta( isset( $entry['faqs'] ) ? $entry['faqs'] : array() );
		$content  = isset( $entry['content'] ) ? (string) $entry['content'] : '';

		$parent_id = 0;
		$parent    = dirname( $path );
		if ( '/' !== $path && '/' !== $parent && '.' !== $parent && '\\' !== $parent ) {
			if ( isset( $ids[ $parent ] ) ) {
				$parent_id = $ids[ $parent ];
			} else {
				$parent_page = webnex_find_page_for_path( $parent );
				$parent_id   = $parent_page ? $parent_page->ID : 0;
			}
		}

		$existing = webnex_find_page_for_path( $path );

		if ( ! $existing ) {
			$id = wp_insert_post(
				wp_slash(
					array(
						'post_type'    => 'page',
						'post_status'  => 'publish',
						'post_title'   => $title,
						'post_name'    => '/' === $path ? 'home' : basename( $path ),
						'post_parent'  => $parent_id,
						'post_content' => $content,
						'meta_input'   => $meta + $faq_meta,
					)
				),
				true
			);
			if ( is_wp_error( $id ) ) {
				$report[] = array( $path, 'error: ' . $id->get_error_message() );
				continue;
			}
			$ids[ $path ] = $id;
			$report[]     = array( $path, 'created' );
			continue;
		}

		$id           = $existing->ID;
		$ids[ $path ] = $id;
		$changed      = array();

		foreach ( $meta as $key => $value ) {
			if ( $overwrite || '' === (string) get_post_meta( $id, $key, true ) ) {
				update_post_meta( $id, $key, wp_slash( $value ) );
				$changed['seo'] = 'SEO';
			}
		}
		if ( $faq_meta && ( $overwrite || '' === (string) get_post_meta( $id, 'faqs', true ) ) ) {
			foreach ( $faq_meta as $key => $value ) {
				update_post_meta( $id, $key, wp_slash( $value ) );
			}
			$changed['faqs'] = 'FAQs';
		}
		$update = array( 'ID' => $id );
		// WordPress creates a draft "Privacy Policy" page with sample text on
		// install; it was never live, so the website's own text replaces it.
		$is_wp_sample = 'publish' !== $existing->post_status
			&& (int) get_option( 'wp_page_for_privacy_policy' ) === (int) $id;
		if ( '' !== $content && ( $overwrite || $is_wp_sample || '' === trim( $existing->post_content ) ) ) {
			$update['post_content'] = $content;
			$changed['content']     = 'text';
		}
		if ( 'publish' !== $existing->post_status ) {
			$update['post_status'] = 'publish';
			$changed['status']     = 'published';
		}
		// Saving again also lets Yoast SEO refresh its data for the page.
		wp_update_post( wp_slash( $update ) );

		$report[] = array( $path, $changed ? 'updated (' . implode( ', ', $changed ) . ')' : 'already set up, kept as is' );
	}

	// Remove WordPress' untouched sample content so it never shows on the site.
	$samples = array(
		array( 'page', 'sample-page', 'This is an example page' ),
		array( 'post', 'hello-world', 'Welcome to WordPress' ),
	);
	foreach ( $samples as $sample ) {
		$found = get_page_by_path( $sample[1], OBJECT, $sample[0] );
		if ( $found && 'trash' !== $found->post_status && false !== strpos( $found->post_content, $sample[2] ) ) {
			wp_trash_post( $found->ID );
			$report[] = array( '/' . $sample[1], 'WordPress sample ' . $sample[0] . ' moved to trash' );
		}
	}

	// Fill each page's "Page content" fields with the website's current text.
	$report = array_merge( $report, webnex_import_page_content( $ids, $overwrite ) );

	// Settings → Reading: static homepage and posts page.
	if ( ! empty( $ids['/'] ) ) {
		update_option( 'show_on_front', 'page' );
		update_option( 'page_on_front', (int) $ids['/'] );
	}
	if ( ! empty( $ids['/blog'] ) ) {
		update_option( 'page_for_posts', (int) $ids['/blog'] );
	}

	// Post addresses must match the website: /blog/post-name/.
	global $wp_rewrite;
	if ( '/blog/%postname%/' !== get_option( 'permalink_structure' ) ) {
		$wp_rewrite->set_permalink_structure( '/blog/%postname%/' );
		$report[] = array( 'Permalinks', 'set to /blog/%postname%/' );
	}
	// Hard flush: also writes the WordPress rules to .htaccess when possible.
	flush_rewrite_rules( true );

	unset( $GLOBALS['webnex_importing'] );

	if ( webnex_rebuild_configured() ) {
		$result   = webnex_send_rebuild( 'Content import' );
		$report[] = array( 'Website rebuild', is_wp_error( $result ) ? 'failed: ' . $result->get_error_message() : 'started' );
	}

	update_option( 'webnex_last_import', time(), false );
	return $report;
}

function webnex_handle_import() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'You are not allowed to do this.' );
	}
	check_admin_referer( 'webnex_import' );

	$report = webnex_run_import( ! empty( $_POST['webnex_overwrite'] ) );
	set_transient( 'webnex_import_report_' . get_current_user_id(), $report, 10 * MINUTE_IN_SECONDS );

	wp_safe_redirect( admin_url( 'options-general.php?page=webnex-headless&webnex_imported=1' ) );
	exit;
}
add_action( 'admin_post_webnex_import', 'webnex_handle_import' );


/**
 * Fills the "Page content" fields (and the Site-wide content page). Works in
 * ~20-second batches; what is left is finished by "Continue import".
 *
 * @param array $ids  website path => page ID (pages created by the import).
 */
function webnex_import_page_content( $ids, $overwrite, $pending = null ) {
	$schema = webnex_content_schema();
	if ( empty( $schema['pages'] ) ) {
		return array( array( 'Page content', 'skipped: the website has not been published with the new version yet (content-schema.json not found)' ) );
	}
	if ( null === $pending ) {
		$pending = array( WEBNEX_SITE_CONTENT_PATH => webnex_ensure_site_content_page() );
		foreach ( array_keys( $schema['pages'] ) as $path ) {
			$page = isset( $ids[ $path ] ) ? get_post( $ids[ $path ] ) : webnex_find_page_for_path( $path );
			if ( $page ) {
				$pending[ $path ] = (int) $page->ID;
			}
		}
	}
	$start  = microtime( true );
	$filled = 0;
	foreach ( $pending as $path => $post_id ) {
		if ( microtime( true ) - $start > 20 ) {
			break;
		}
		if ( $post_id ) {
			$filled += webnex_import_content_for_post( $post_id, $path, $overwrite );
		}
		unset( $pending[ $path ] );
	}
	update_option( 'webnex_import_pending', $pending ? array( 'pending' => $pending, 'overwrite' => (bool) $overwrite ) : '', false );
	return array(
		array(
			'Page content',
			$pending
				? sprintf( '%d fields filled so far; %d pages left. Click "Continue import" below.', $filled, count( $pending ) )
				: sprintf( '%d fields filled with the current website text', $filled ),
		),
	);
}

function webnex_handle_import_continue() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'You are not allowed to do this.' );
	}
	check_admin_referer( 'webnex_import' );
	$state  = get_option( 'webnex_import_pending' );
	$report = is_array( $state ) ? webnex_import_page_content( array(), ! empty( $state['overwrite'] ), $state['pending'] ) : array( array( 'Page content', 'nothing left to import' ) );
	set_transient( 'webnex_import_report_' . get_current_user_id(), $report, 10 * MINUTE_IN_SECONDS );
	wp_safe_redirect( admin_url( 'options-general.php?page=webnex-headless&webnex_imported=1' ) );
	exit;
}
add_action( 'admin_post_webnex_import_continue', 'webnex_handle_import_continue' );
