<?php
/**
 * Form entries → Email texts: who receives each form, and every word of the
 * emails it sends (subject lines, headings, thank-you message, signature).
 *
 * Saved in the option `webnex_form_texts` as form => key => text. An empty
 * box keeps the original text.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Editable texts: key => [label, help, multi-line]. */
function webnex_form_text_fields( $form ) {
	$fields = array(
		'send_to'         => array( 'Send submissions to', 'Email address(es) that receive this form, separated by commas. Leave empty to use the address in Settings → Webnex Headless.', false ),
		'admin_subject'   => array( 'Subject of the email you receive', 'Use {fieldName} to insert an answer, e.g. {packageName}.', false ),
		'heading'         => array( 'Heading of the email you receive', '', false ),
		'client_subject'  => array( 'Subject of the thank-you email', '', false ),
		'client_heading'  => array( 'Heading of the thank-you email', '', false ),
		'client_intro'    => array( 'Thank-you message', 'Basic HTML like &lt;strong&gt; is allowed. Use {fieldName} to insert an answer.', true ),
		'client_footer'   => array( 'Closing line', '', true ),
		'signoff'         => array( 'Signature', 'One line per row.', true ),
		'success_message' => array( 'Message returned to the website', 'Shown if the website displays the server reply.', false ),
	);
	if ( 'newsletter' === $form ) {
		unset( $fields['client_footer'], $fields['signoff'] );
		$fields['client_heading'][0] = 'Heading of the welcome email';
		$fields['client_subject'][0] = 'Subject of the welcome email';
		$fields['client_intro']      = array( 'Welcome message', 'Leave an empty line between paragraphs.', true );
		$fields                      = array_slice( $fields, 0, 5, true )
			+ array( 'client_tagline' => array( 'Line under the welcome heading', '', false ) )
			+ array_slice( $fields, 5, null, true )
			+ array( 'button_text' => array( 'Button text', '', false ) );
	}
	return $fields;
}

/** Form definitions with the edited texts applied. */
function webnex_form_definitions() {
	$definitions = webnex_form_definitions_default();
	$saved       = get_option( 'webnex_form_texts', array() );
	foreach ( $definitions as $form => &$def ) {
		$def += array( 'signoff' => "Best regards,\nWebnex Designs Team", 'send_to' => '' );
		if ( empty( $saved[ $form ] ) || ! is_array( $saved[ $form ] ) ) {
			continue;
		}
		foreach ( webnex_form_text_fields( $form ) as $key => $field ) {
			if ( isset( $saved[ $form ][ $key ] ) && '' !== trim( $saved[ $form ][ $key ] ) ) {
				$def[ $key ] = $saved[ $form ][ $key ];
			}
		}
	}
	return $definitions;
}

add_action(
	'admin_menu',
	function () {
		add_submenu_page(
			'edit.php?post_type=webnex_form_entry',
			'Email texts',
			'Email texts',
			'manage_options',
			'webnex-form-texts',
			'webnex_render_form_texts_page'
		);
	}
);

function webnex_render_form_texts_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$defaults = webnex_form_definitions_default();
	$saved    = get_option( 'webnex_form_texts', array() );
	$current  = isset( $_GET['form'] ) && isset( $defaults[ $_GET['form'] ] ) ? sanitize_key( $_GET['form'] ) : 'contact'; // phpcs:ignore WordPress.Security.NonceVerification
	$def      = $defaults[ $current ] + array( 'signoff' => "Best regards,\nWebnex Designs Team", 'send_to' => '' );
	?>
	<div class="wrap">
		<h1>Form email texts</h1>
		<p>Who receives each website form, and the words of the emails it sends. An empty box keeps the original text (shown in grey).</p>
		<?php if ( isset( $_GET['saved'] ) ) : // phpcs:ignore WordPress.Security.NonceVerification ?>
			<div class="notice notice-success is-dismissible"><p>Saved. New submissions use these texts right away (no website publish needed).</p></div>
		<?php endif; ?>
		<nav class="nav-tab-wrapper">
			<?php foreach ( $defaults as $form => $form_def ) : ?>
				<a class="nav-tab <?php echo $form === $current ? 'nav-tab-active' : ''; ?>" href="<?php echo esc_url( add_query_arg( array( 'post_type' => 'webnex_form_entry', 'page' => 'webnex-form-texts', 'form' => $form ), admin_url( 'edit.php' ) ) ); ?>"><?php echo esc_html( $form_def['label'] ); ?></a>
			<?php endforeach; ?>
		</nav>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<?php wp_nonce_field( 'webnex_form_texts' ); ?>
			<input type="hidden" name="action" value="webnex_form_texts">
			<input type="hidden" name="form" value="<?php echo esc_attr( $current ); ?>">
			<table class="form-table" role="presentation">
				<?php foreach ( webnex_form_text_fields( $current ) as $key => $field ) : ?>
					<?php
					$value       = isset( $saved[ $current ][ $key ] ) ? $saved[ $current ][ $key ] : '';
					$placeholder = isset( $def[ $key ] ) ? (string) $def[ $key ] : '';
					if ( 'send_to' === $key ) {
						$placeholder = webnex_setting( 'forms_to' );
					}
					?>
					<tr>
						<th scope="row"><label for="wx-<?php echo esc_attr( $key ); ?>"><?php echo esc_html( $field[0] ); ?></label></th>
						<td>
							<?php if ( $field[2] ) : ?>
								<textarea class="large-text" rows="4" id="wx-<?php echo esc_attr( $key ); ?>" name="texts[<?php echo esc_attr( $key ); ?>]" placeholder="<?php echo esc_attr( $placeholder ); ?>"><?php echo esc_textarea( $value ); ?></textarea>
							<?php else : ?>
								<input class="large-text" type="text" id="wx-<?php echo esc_attr( $key ); ?>" name="texts[<?php echo esc_attr( $key ); ?>]" value="<?php echo esc_attr( $value ); ?>" placeholder="<?php echo esc_attr( $placeholder ); ?>">
							<?php endif; ?>
							<?php if ( $field[1] ) : ?>
								<p class="description"><?php echo wp_kses_post( $field[1] ); ?></p>
							<?php endif; ?>
						</td>
					</tr>
				<?php endforeach; ?>
			</table>
			<?php submit_button( 'Save email texts' ); ?>
		</form>
	</div>
	<?php
}

add_action(
	'admin_post_webnex_form_texts',
	function () {
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( 'You are not allowed to do this.' );
		}
		check_admin_referer( 'webnex_form_texts' );
		$defaults = webnex_form_definitions_default();
		$form     = isset( $_POST['form'] ) ? sanitize_key( wp_unslash( $_POST['form'] ) ) : '';
		if ( ! isset( $defaults[ $form ] ) ) {
			wp_die( 'Unknown form.' );
		}
		$input = isset( $_POST['texts'] ) && is_array( $_POST['texts'] ) ? wp_unslash( $_POST['texts'] ) : array(); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
		$texts = array();
		foreach ( webnex_form_text_fields( $form ) as $key => $field ) {
			$value = isset( $input[ $key ] ) ? (string) $input[ $key ] : '';
			if ( 'send_to' === $key ) {
				$emails = array_filter( array_map( 'sanitize_email', array_map( 'trim', explode( ',', $value ) ) ) );
				$value  = implode( ', ', $emails );
			} elseif ( 'client_intro' === $key ) {
				$value = wp_kses_post( $value );
			} else {
				$value = sanitize_textarea_field( $value );
			}
			if ( '' !== trim( $value ) ) {
				$texts[ $key ] = $value;
			}
		}
		$saved          = get_option( 'webnex_form_texts', array() );
		$saved          = is_array( $saved ) ? $saved : array();
		$saved[ $form ] = $texts;
		update_option( 'webnex_form_texts', $saved, false );
		wp_safe_redirect( add_query_arg( array( 'post_type' => 'webnex_form_entry', 'page' => 'webnex-form-texts', 'form' => $form, 'saved' => 1 ), admin_url( 'edit.php' ) ) );
		exit;
	}
);
