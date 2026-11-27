<?php
/**
 * Automatic rebuilds: when a page or post is published, updated or
 * unpublished, WordPress asks GitHub to rebuild and redeploy the website
 * (".github/workflows/deploy.yml" in the website repository).
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function webnex_rebuild_configured() {
	return webnex_github_repo() && '' !== trim( webnex_setting( 'github_token' ) );
}

/**
 * Sends the "rebuild" signal to GitHub right away.
 *
 * @return true|WP_Error
 */
function webnex_send_rebuild( $reason ) {
	if ( ! webnex_rebuild_configured() ) {
		$error = new WP_Error( 'webnex_not_configured', 'The GitHub repository or access token is not set (Settings → Webnex Headless).' );
		webnex_log_rebuild( false, $reason, $error->get_error_message() );
		return $error;
	}

	$response = wp_remote_post(
		'https://api.github.com/repos/' . webnex_github_repo() . '/dispatches',
		array(
			'timeout' => 15,
			'headers' => array(
				'Authorization'        => 'Bearer ' . trim( webnex_setting( 'github_token' ) ),
				'Accept'               => 'application/vnd.github+json',
				'X-GitHub-Api-Version' => '2022-11-28',
				'Content-Type'         => 'application/json',
				'User-Agent'           => 'webnex-headless-wordpress',
			),
			'body'    => wp_json_encode(
				array(
					'event_type'     => 'wordpress-publish',
					'client_payload' => array(
						'reason' => mb_substr( (string) $reason, 0, 200 ),
					),
				)
			),
		)
	);

	if ( is_wp_error( $response ) ) {
		webnex_log_rebuild( false, $reason, $response->get_error_message() );
		return $response;
	}

	$code = (int) wp_remote_retrieve_response_code( $response );
	if ( 204 === $code ) {
		webnex_log_rebuild( true, $reason, 'GitHub accepted the rebuild. The site updates in a few minutes.' );
		return true;
	}

	$hints = array(
		401 => 'The GitHub token is wrong or has expired.',
		403 => 'The GitHub token does not have "Contents: Read and write" permission for this repository.',
		404 => 'GitHub could not find the repository. Check the name (owner/repo) and that the token can access it.',
		422 => 'GitHub rejected the request.',
	);
	$body    = json_decode( wp_remote_retrieve_body( $response ), true );
	$message = isset( $hints[ $code ] ) ? $hints[ $code ] : 'GitHub returned an error.';
	if ( is_array( $body ) && ! empty( $body['message'] ) ) {
		$message .= ' (GitHub: ' . $body['message'] . ')';
	}
	$message = sprintf( 'HTTP %d — %s', $code, $message );

	webnex_log_rebuild( false, $reason, $message );
	return new WP_Error( 'webnex_github_error', $message );
}

function webnex_log_rebuild( $ok, $reason, $message ) {
	update_option(
		'webnex_last_rebuild',
		array(
			'time'    => time(),
			'ok'      => (bool) $ok,
			'reason'  => mb_substr( (string) $reason, 0, 200 ),
			'message' => mb_substr( (string) $message, 0, 400 ),
		),
		false
	);
}

/**
 * Rebuild after a content change. Saving in the block editor fires several
 * saves in a row, so signals within 20 seconds of each other are merged
 * (the build fetches content later than that, so it still gets everything).
 */
function webnex_queue_rebuild( $reason ) {
	if ( ! empty( $GLOBALS['webnex_importing'] ) ) {
		return;
	}
	if ( '1' !== webnex_setting( 'auto_rebuild' ) || ! webnex_rebuild_configured() ) {
		return;
	}
	if ( get_transient( 'webnex_rebuild_lock' ) ) {
		return;
	}
	set_transient( 'webnex_rebuild_lock', 1, 20 );
	webnex_send_rebuild( $reason );
}

function webnex_on_status_change( $new_status, $old_status, $post ) {
	if ( ! $post instanceof WP_Post ) {
		return;
	}
	if ( wp_is_post_revision( $post ) || wp_is_post_autosave( $post ) ) {
		return;
	}
	if ( ! in_array( $post->post_type, array( 'post', 'page' ), true ) ) {
		return;
	}
	// Drafts and private changes don't affect the live site.
	if ( 'publish' !== $new_status && 'publish' !== $old_status ) {
		return;
	}

	if ( 'publish' === $new_status ) {
		$what = 'publish' === $old_status ? 'updated' : 'published';
	} else {
		$what = 'unpublished';
	}
	webnex_queue_rebuild( sprintf( '%s "%s" %s', ucfirst( $post->post_type ), $post->post_title, $what ) );
}
add_action( 'transition_post_status', 'webnex_on_status_change', 10, 3 );

/* Manual "Rebuild site" (admin bar + settings page). */

function webnex_rebuild_url() {
	return wp_nonce_url( admin_url( 'admin-post.php?action=webnex_rebuild' ), 'webnex_rebuild' );
}

function webnex_handle_manual_rebuild() {
	if ( ! current_user_can( 'edit_pages' ) ) {
		wp_die( 'You are not allowed to do this.' );
	}
	check_admin_referer( 'webnex_rebuild' );

	$user   = wp_get_current_user();
	$result = webnex_send_rebuild( 'Manual rebuild by ' . $user->display_name );

	$back = wp_get_referer() ? wp_get_referer() : admin_url( 'options-general.php?page=webnex-headless' );
	wp_safe_redirect( add_query_arg( 'webnex_rebuild', is_wp_error( $result ) ? 'error' : 'ok', $back ) );
	exit;
}
add_action( 'admin_post_webnex_rebuild', 'webnex_handle_manual_rebuild' );

function webnex_admin_bar_rebuild( $admin_bar ) {
	if ( ! current_user_can( 'edit_pages' ) || ! is_admin() ) {
		return;
	}
	$last  = get_option( 'webnex_last_rebuild' );
	$title = 'Rebuild website';
	if ( is_array( $last ) && ! empty( $last['time'] ) ) {
		$title .= sprintf(
			' — last: %s ago%s',
			human_time_diff( $last['time'] ),
			empty( $last['ok'] ) ? ' (failed)' : ''
		);
	}
	$admin_bar->add_node(
		array(
			'id'    => 'webnex-rebuild',
			'title' => '<span class="ab-icon dashicons dashicons-update" style="top:2px"></span>Rebuild site',
			'href'  => webnex_rebuild_url(),
			'meta'  => array( 'title' => $title ),
		)
	);
}
add_action( 'admin_bar_menu', 'webnex_admin_bar_rebuild', 100 );

function webnex_rebuild_notice() {
	if ( empty( $_GET['webnex_rebuild'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
		return;
	}
	$ok   = 'ok' === $_GET['webnex_rebuild']; // phpcs:ignore WordPress.Security.NonceVerification
	$last = get_option( 'webnex_last_rebuild' );
	$text = is_array( $last ) ? $last['message'] : '';
	printf(
		'<div class="notice notice-%s is-dismissible"><p><strong>%s</strong> %s</p></div>',
		$ok ? 'success' : 'error',
		$ok ? 'Website rebuild started.' : 'Rebuild failed.',
		esc_html( $text )
	);
}
add_action( 'admin_notices', 'webnex_rebuild_notice' );
