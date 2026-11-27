<?php
/**
 * WordPress is only the editing backend. Its public pages are redirected to
 * the same path on the real website so Google never indexes two copies.
 * The admin area, the REST API (used by the website build and forms),
 * logins, cron and files in wp-content keep working normally.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function webnex_redirect_frontend() {
	if ( '1' !== webnex_setting( 'redirect_frontend' ) ) {
		return;
	}
	if ( is_admin() || wp_doing_ajax() || wp_doing_cron() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) || ( defined( 'WP_CLI' ) && WP_CLI ) ) {
		return;
	}
	// Let editors preview drafts in WordPress itself.
	if ( is_preview() || is_customize_preview() ) {
		header( 'X-Robots-Tag: noindex, nofollow', true );
		return;
	}

	$request = isset( $_SERVER['REQUEST_URI'] ) ? wp_unslash( $_SERVER['REQUEST_URI'] ) : '/'; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
	$path    = (string) wp_parse_url( $request, PHP_URL_PATH );
	$base    = untrailingslashit( (string) wp_parse_url( home_url( '/' ), PHP_URL_PATH ) );
	if ( $base && 0 === strpos( $path, $base ) ) {
		$path = substr( $path, strlen( $base ) );
	}
	$path = '/' . ltrim( $path, '/' );

	wp_redirect( webnex_site_url() . $path, 301, 'Webnex Headless' ); // phpcs:ignore WordPress.Security.SafeRedirect
	exit;
}
add_action( 'template_redirect', 'webnex_redirect_frontend', 0 );

// The website builds its own sitemap.xml, so WordPress' sitemaps are off.
add_filter( 'wp_sitemaps_enabled', '__return_false' );
add_filter( 'wpseo_enable_xml_sitemap', '__return_false' );
