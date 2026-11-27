<?php
/**
 * Settings: stored in the "webnex_headless" option, editable under
 * Settings → Webnex Headless. Any value can instead be fixed in wp-config.php
 * with a constant (constants win), e.g. define( 'WEBNEX_GITHUB_TOKEN', '...' ).
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Setting key => wp-config.php constant that overrides it. */
function webnex_setting_constants() {
	return array(
		'site_url'          => 'WEBNEX_SITE_URL',
		'github_repo'       => 'WEBNEX_GITHUB_REPO',
		'github_token'      => 'WEBNEX_GITHUB_TOKEN',
		'forms_to'          => 'WEBNEX_FORMS_TO',
		'recaptcha_secret'  => 'WEBNEX_RECAPTCHA_SECRET',
		'auto_rebuild'      => 'WEBNEX_AUTO_REBUILD',
		'redirect_frontend' => 'WEBNEX_REDIRECT_FRONTEND',
	);
}

function webnex_setting_defaults() {
	return array(
		'site_url'          => 'https://webnexdesigns.com',
		'github_repo'       => '',
		'github_token'      => '',
		'forms_to'          => '',
		'recaptcha_secret'  => '',
		'auto_rebuild'      => '1',
		'redirect_frontend' => '1',
	);
}

/** True when the value comes from wp-config.php. */
function webnex_setting_is_constant( $key ) {
	$constants = webnex_setting_constants();
	return isset( $constants[ $key ] ) && defined( $constants[ $key ] );
}

function webnex_setting( $key ) {
	$constants = webnex_setting_constants();
	if ( isset( $constants[ $key ] ) && defined( $constants[ $key ] ) ) {
		$value = constant( $constants[ $key ] );
		return is_bool( $value ) ? ( $value ? '1' : '0' ) : (string) $value;
	}

	$options  = get_option( 'webnex_headless', array() );
	$defaults = webnex_setting_defaults();
	$value    = ( is_array( $options ) && isset( $options[ $key ] ) ) ? (string) $options[ $key ] : '';

	if ( '' === $value ) {
		if ( 'forms_to' === $key ) {
			return (string) get_option( 'admin_email' );
		}
		return isset( $defaults[ $key ] ) ? $defaults[ $key ] : '';
	}
	return $value;
}

/** Public site address without trailing slash. */
function webnex_site_url() {
	return untrailingslashit( webnex_setting( 'site_url' ) );
}

/** "owner/repo" from either "owner/repo" or a GitHub URL. */
function webnex_github_repo() {
	$repo = trim( webnex_setting( 'github_repo' ) );
	$repo = preg_replace( '#^(https?://)?(www\.)?github\.com/#i', '', $repo );
	$repo = preg_replace( '#\.git$#i', '', trim( $repo, "/ \t" ) );
	return preg_match( '#^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$#', $repo ) ? $repo : '';
}
