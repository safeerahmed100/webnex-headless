<?php
/**
 * Website forms. The static website can't send email itself, so its forms
 * post to this REST endpoint:
 *
 *   POST /wp-json/webnex/v1/forms/{form}
 *
 * {form} is one of: contact, package-inquiry, newsletter, website-brief,
 * mobile-app-brief, logo-brief. The fields and emails match the old Next.js
 * API routes. Every submission is also saved under "Form entries" so a lead
 * is never lost if an email fails.
 *
 * For reliable delivery install "WP Mail SMTP" and connect your mailbox.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const WEBNEX_PHONE = '(888) 832-0605';

/** The forms as written; texts edited under Form entries → Email texts are applied on top. */
function webnex_form_definitions_default() {
	$questions = 'If you have any questions, feel free to reach out to us.';
	$urgent    = 'If you have any urgent matters, please feel free to call us at ' . WEBNEX_PHONE . '.';

	return array(
		'contact'          => array(
			'label'           => 'Contact form',
			'email_field'     => 'email',
			'name_fields'     => array( 'firstName', 'lastName' ),
			'admin_subject'   => 'New Contact Form Submission',
			'heading'         => 'New Contact Form Submission',
			'sections'        => array(
				'Contact Information' => array(
					'firstName' => 'First Name',
					'lastName'  => 'Last Name',
					'email'     => 'Email',
					'phone'     => 'Phone',
				),
				'Message'             => array( 'message' => '' ),
			),
			'client_subject'  => 'Thank You for Contacting Webnex Designs',
			'client_heading'  => 'Thank You for Contacting Us!',
			'client_intro'    => 'We have received your message and will get back to you as soon as possible.',
			'client_details'  => array(
				'title'  => 'Your Message Details:',
				'fields' => array(
					'email'   => 'Email',
					'phone'   => 'Phone',
					'message' => 'Message',
				),
			),
			'client_footer'   => $urgent,
			'success_message' => 'Emails sent successfully!',
		),
		'package-inquiry'  => array(
			'label'           => 'Package inquiry',
			'email_field'     => 'email',
			'name_fields'     => array( 'name' ),
			'admin_subject'   => 'New Package Inquiry - {packageName}',
			'heading'         => 'New Package Inquiry Submission',
			'sections'        => array(
				'Package Information' => array(
					'packageName'  => 'Package',
					'packagePrice' => 'Price',
				),
				'Client Information'  => array(
					'name'          => 'Name',
					'email'         => 'Email',
					'contactNumber' => 'Contact Number',
				),
				'Project Description' => array( 'projectDescription' => '' ),
			),
			'client_subject'  => 'Thank You for Your {packageName} Inquiry - Webnex Designs',
			'client_heading'  => 'Thank You for Your Inquiry!',
			'client_intro'    => 'We have received your inquiry for our <strong>{packageName}</strong> package and will get back to you as soon as possible.',
			'client_details'  => array(
				'title'  => 'Your Inquiry Details:',
				'fields' => array(
					'packageName'        => 'Package',
					'packagePrice'       => 'Price',
					'contactNumber'      => 'Contact Number',
					'projectDescription' => 'Project Description',
				),
			),
			'client_footer'   => $urgent,
			'success_message' => 'Inquiry sent successfully!',
		),
		'mobile-app-brief' => array(
			'label'           => 'Mobile app brief',
			'email_field'     => 'businessEmail',
			'name_fields'     => array( 'firstName', 'lastName' ),
			'attachments'     => true,
			'admin_subject'   => 'New Mobile App Brief Form Submission',
			'heading'         => 'New Mobile App Brief Form Submission',
			'sections'        => array(
				'Company Foundation' => array(
					'firstName'     => 'First Name',
					'lastName'      => 'Last Name',
					'businessEmail' => 'Business Email',
					'phone'         => 'Phone',
					'company'       => 'Company',
					'industry'      => 'Industry',
				),
				'App Requirements'   => array(
					'appType'         => 'App Type',
					'appPurpose'      => 'App Purpose',
					'designMaterials' => 'Design Materials',
					'appFeatures'     => 'App Features',
					'budget'          => 'Budget',
					'timeline'        => 'Timeline',
				),
			),
			'client_subject'  => 'Thank You for Your Mobile App Brief Submission',
			'client_heading'  => 'Thank You for Your Submission!',
			'client_intro'    => 'We have received your mobile app brief form submission. Our team will review your requirements and get back to you shortly.',
			'client_footer'   => $questions,
			'success_message' => 'Emails sent successfully!',
		),
		'logo-brief'       => array(
			'label'           => 'Logo brief',
			'email_field'     => 'businessEmail',
			'name_fields'     => array( 'firstName', 'lastName' ),
			'attachments'     => true,
			'admin_subject'   => 'New Logo Brief Form Submission',
			'heading'         => 'New Logo Brief Form Submission',
			'sections'        => array(
				'Company Foundation' => array(
					'firstName'     => 'First Name',
					'lastName'      => 'Last Name',
					'businessEmail' => 'Business Email',
					'phone'         => 'Phone',
					'company'       => 'Company',
					'industry'      => 'Industry',
					'audience'      => 'Target Audience',
				),
				'Design Vision'      => array(
					'brandColors'          => 'Brand Colors',
					'selectedTypographies' => 'Typography Styles',
					'logoStyle'            => 'Logo Style',
					'inspiration'          => 'Inspiration',
					'referenceText'        => 'Reference Text',
				),
				'Brand Essence'      => array(
					'brandTagline' => 'Brand Tagline',
					'specialNotes' => 'Special Considerations',
				),
			),
			'client_subject'  => 'Thank You for Your Logo Brief Submission',
			'client_heading'  => 'Thank You for Your Submission!',
			'client_intro'    => 'We have received your logo brief form submission. Our team will review your requirements and get back to you shortly.',
			'client_footer'   => $questions,
			'success_message' => 'Emails sent successfully!',
		),
		'website-brief'    => array(
			'label'           => 'Website design brief',
			'email_field'     => 'businessEmail',
			'name_fields'     => array( 'firstName', 'lastName' ),
			'attachments'     => true,
			'admin_subject'   => 'New Website Design Brief Form Submission',
			'heading'         => 'New Website Design Brief Form Submission',
			'sections'        => array(
				'Company Information'    => array(
					'firstName'     => 'First Name',
					'lastName'      => 'Last Name',
					'businessEmail' => 'Business Email',
					'phone'         => 'Phone',
					'company'       => 'Company',
					'website'       => 'Website',
				),
				'Design Vision'          => array(
					'brandColors'          => 'Brand Colors',
					'projectGoals'         => 'Project Goals',
					'targetAudience'       => 'Target Audience',
					'selectedTypographies' => 'Typography Styles',
					'logoStyle'            => 'Logo Style',
					'inspiration'          => 'Inspiration',
					'referenceText'        => 'Reference Websites',
				),
				'Website Structure'      => array(
					'selectedPages'   => 'Required Pages',
					'specialFeatures' => 'Special Features',
				),
				'Technical Requirements' => array(
					'cms'         => 'CMS Preference',
					'hosting'     => 'Hosting',
					'maintenance' => 'Maintenance',
				),
				'Project Details'        => array(
					'budget'                 => 'Budget',
					'timeline'               => 'Timeline',
					'additionalRequirements' => 'Additional Requirements',
				),
			),
			'client_subject'  => 'Thank You for Your Website Design Brief Submission',
			'client_heading'  => 'Thank You for Your Submission!',
			'client_intro'    => 'We have received your website design brief form submission. Our team will review your requirements and get back to you shortly.',
			'client_details'  => array(
				'title'  => 'Your Submission Details:',
				'fields' => array(
					'company'      => 'Company',
					'projectGoals' => 'Project Goals',
					'budget'       => 'Budget',
					'timeline'     => 'Timeline',
				),
			),
			'client_footer'   => $questions,
			'success_message' => 'Emails sent successfully!',
		),
		'newsletter'       => array(
			'label'           => 'Newsletter signup',
			'email_field'     => 'email',
			'name_fields'     => array(),
			'admin_subject'   => 'New Newsletter Subscriber: {email}',
			'heading'         => 'New Newsletter Subscriber',
			'client_subject'  => 'Welcome to Webnex Designs Newsletter!',
			'client_heading'  => 'Welcome Aboard!',
			'client_tagline'  => "You're now part of the Webnex Designs community.",
			'client_intro'    => "Thank you for subscribing to our newsletter! You'll be the first to hear about our latest projects, design insights, industry trends, and exclusive offers.\n\nAt Webnex Designs, we're passionate about creating premium digital experiences that help brands stand out. Stay tuned for inspiration delivered straight to your inbox.",
			'button_text'     => 'Explore Our Work',
			'success_message' => 'Successfully subscribed!',
		),
	);
}

/* ------------------------------------------------------------------ */
/* Saved entries                                                       */
/* ------------------------------------------------------------------ */

function webnex_register_entry_post_type() {
	register_post_type(
		'webnex_form_entry',
		array(
			'labels'          => array(
				'name'          => 'Form entries',
				'singular_name' => 'Form entry',
				'menu_name'     => 'Form entries',
				'all_items'     => 'All entries',
				'edit_item'     => 'Form entry',
				'search_items'  => 'Search entries',
				'not_found'     => 'No form entries yet.',
			),
			'public'          => false,
			'show_ui'         => true,
			'show_in_menu'    => true,
			'show_in_rest'    => false,
			'menu_icon'       => 'dashicons-email-alt',
			'menu_position'   => 26,
			'supports'        => array( 'title' ),
			'capability_type' => 'post',
			'capabilities'    => array( 'create_posts' => 'do_not_allow' ),
			'map_meta_cap'    => true,
		)
	);
}
add_action( 'init', 'webnex_register_entry_post_type' );

function webnex_entry_meta_box() {
	add_meta_box(
		'webnex-entry-details',
		'Submission',
		function ( $post ) {
			$sent = get_post_meta( $post->ID, '_webnex_email_sent', true );
			echo '<p><strong>Form:</strong> ' . esc_html( get_post_meta( $post->ID, '_webnex_form_label', true ) ) . '<br>';
			echo '<strong>Received:</strong> ' . esc_html( get_the_date( 'F j, Y g:i a', $post ) ) . '<br>';
			echo '<strong>Notification email:</strong> ' . ( '1' === $sent ? 'sent' : '<span style="color:#b32d2e">failed — check WP Mail SMTP</span>' ) . '</p><hr>';
			echo wp_kses_post( $post->post_content );
		},
		'webnex_form_entry',
		'normal',
		'high'
	);
}
add_action( 'add_meta_boxes', 'webnex_entry_meta_box' );

add_filter(
	'manage_webnex_form_entry_posts_columns',
	function ( $columns ) {
		return array(
			'cb'           => isset( $columns['cb'] ) ? $columns['cb'] : '',
			'title'        => 'Entry',
			'webnex_form'  => 'Form',
			'webnex_email' => 'Email',
			'webnex_sent'  => 'Notification',
			'date'         => 'Date',
		);
	}
);

add_action(
	'manage_webnex_form_entry_posts_custom_column',
	function ( $column, $post_id ) {
		if ( 'webnex_form' === $column ) {
			echo esc_html( get_post_meta( $post_id, '_webnex_form_label', true ) );
		} elseif ( 'webnex_email' === $column ) {
			echo esc_html( get_post_meta( $post_id, '_webnex_email', true ) );
		} elseif ( 'webnex_sent' === $column ) {
			echo '1' === get_post_meta( $post_id, '_webnex_email_sent', true ) ? 'Sent' : '<span style="color:#b32d2e">Failed</span>';
		}
	},
	10,
	2
);

/* ------------------------------------------------------------------ */
/* REST endpoint                                                       */
/* ------------------------------------------------------------------ */

add_action(
	'rest_api_init',
	function () {
		register_rest_route(
			'webnex/v1',
			'/forms/(?P<form>[a-z-]+)',
			array(
				'methods'             => 'POST',
				'callback'            => 'webnex_handle_form',
				'permission_callback' => '__return_true',
				'args'                => array(
					'form' => array(
						'type' => 'string',
						'enum' => array_keys( webnex_form_definitions() ),
					),
				),
			)
		);
	}
);

function webnex_form_reply( $success, $message, $status = 200 ) {
	return new WP_REST_Response(
		array(
			'success' => (bool) $success,
			'message' => $message,
		),
		$status
	);
}

function webnex_client_ip() {
	// Behind Cloudflare every visitor would share Cloudflare's address.
	foreach ( array( 'HTTP_CF_CONNECTING_IP', 'REMOTE_ADDR' ) as $key ) {
		if ( ! empty( $_SERVER[ $key ] ) ) {
			return sanitize_text_field( wp_unslash( $_SERVER[ $key ] ) ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
		}
	}
	return '';
}

/** At most 8 submissions per form per visitor every 10 minutes. */
function webnex_rate_limited( $form ) {
	$key   = 'webnex_rl_' . md5( $form . '|' . webnex_client_ip() );
	$count = (int) get_transient( $key );
	if ( $count >= 8 ) {
		return true;
	}
	set_transient( $key, $count + 1, 10 * MINUTE_IN_SECONDS );
	return false;
}

/** reCAPTCHA v3 check; only runs when a secret key is configured. */
function webnex_verify_recaptcha( $token ) {
	$secret = trim( webnex_setting( 'recaptcha_secret' ) );
	if ( '' === $secret ) {
		return true;
	}
	if ( ! is_string( $token ) || '' === $token ) {
		return false;
	}
	$response = wp_remote_post(
		'https://www.google.com/recaptcha/api/siteverify',
		array(
			'timeout' => 10,
			'body'    => array(
				'secret'   => $secret,
				'response' => $token,
				'remoteip' => webnex_client_ip(),
			),
		)
	);
	if ( is_wp_error( $response ) ) {
		return true; // Google unreachable: don't lose the lead.
	}
	$body = json_decode( wp_remote_retrieve_body( $response ), true );
	if ( empty( $body['success'] ) ) {
		return false;
	}
	return ! isset( $body['score'] ) || (float) $body['score'] >= 0.3;
}

function webnex_plain_value( $value ) {
	if ( is_array( $value ) ) {
		$value = implode(
			', ',
			array_filter(
				array_map(
					function ( $item ) {
						return is_scalar( $item ) ? trim( (string) $item ) : '';
					},
					$value
				)
			)
		);
	} elseif ( is_bool( $value ) ) {
		$value = $value ? 'Yes' : 'No';
	} elseif ( ! is_scalar( $value ) ) {
		$value = '';
	}
	return trim( wp_strip_all_tags( (string) $value ) );
}

/** Escaped value for an email, "N/A" when empty. */
function webnex_html_value( $value ) {
	$plain = webnex_plain_value( $value );
	return '' === $plain ? 'N/A' : nl2br( esc_html( $plain ) );
}

/** Replaces {field} placeholders with escaped submitted values. */
function webnex_fill( $template, $data ) {
	return preg_replace_callback(
		'/\{([A-Za-z]+)\}/',
		function ( $match ) use ( $data ) {
			$value = isset( $data[ $match[1] ] ) ? webnex_plain_value( $data[ $match[1] ] ) : '';
			return esc_html( $value );
		},
		$template
	);
}

function webnex_fill_plain( $template, $data ) {
	return preg_replace_callback(
		'/\{([A-Za-z]+)\}/',
		function ( $match ) use ( $data ) {
			return isset( $data[ $match[1] ] ) ? webnex_plain_value( $data[ $match[1] ] ) : '';
		},
		$template
	);
}

/**
 * Writes uploaded files (base64 from the brief forms) to a temporary folder.
 *
 * @return array{0: string[], 1: string, 2: string[]} paths, folder, names
 */
function webnex_prepare_attachments( $items ) {
	$allowed = array( 'jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp', 'tif', 'tiff', 'heic', 'pdf', 'doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx', 'csv', 'txt', 'rtf', 'odt', 'zip', 'rar', '7z', 'ai', 'psd', 'eps', 'sketch', 'fig', 'xd' );
	$paths   = array();
	$names   = array();
	$folder  = '';
	$total   = 0;

	if ( ! is_array( $items ) ) {
		return array( $paths, $folder, $names );
	}

	foreach ( array_slice( $items, 0, 10 ) as $index => $item ) {
		if ( ! is_array( $item ) || empty( $item['content'] ) || ! is_string( $item['content'] ) ) {
			continue;
		}
		$name = sanitize_file_name( isset( $item['filename'] ) ? (string) $item['filename'] : 'file' );
		$ext  = strtolower( pathinfo( $name, PATHINFO_EXTENSION ) );
		if ( ! in_array( $ext, $allowed, true ) ) {
			continue;
		}
		$data = base64_decode( $item['content'], true ); // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions
		if ( false === $data ) {
			continue;
		}
		$size = strlen( $data );
		if ( $size > 15 * MB_IN_BYTES || $total + $size > 25 * MB_IN_BYTES ) {
			continue;
		}
		if ( ! $folder ) {
			$folder = trailingslashit( get_temp_dir() ) . 'webnex-' . wp_generate_password( 16, false );
			wp_mkdir_p( $folder );
		}
		if ( in_array( $name, $names, true ) ) {
			$name = $index . '-' . $name;
		}
		$path = $folder . '/' . $name;
		if ( false !== file_put_contents( $path, $data ) ) { // phpcs:ignore WordPress.WP.AlternativeFunctions
			$paths[] = $path;
			$names[] = $name;
			$total  += $size;
		}
	}

	return array( $paths, $folder, $names );
}

function webnex_cleanup_attachments( $paths, $folder ) {
	foreach ( $paths as $path ) {
		if ( file_exists( $path ) ) {
			wp_delete_file( $path );
		}
	}
	if ( $folder && is_dir( $folder ) ) {
		@rmdir( $folder ); // phpcs:ignore WordPress.PHP.NoSilencedErrors, WordPress.WP.AlternativeFunctions
	}
}

function webnex_send_html_mail( $to, $subject, $html, $reply_to = '', $attachments = array() ) {
	$headers = array( 'Content-Type: text/html; charset=UTF-8' );
	if ( $reply_to && is_email( $reply_to ) ) {
		$headers[] = 'Reply-To: ' . $reply_to;
	}
	return wp_mail( $to, $subject, $html, $headers, $attachments );
}

function webnex_handle_form( WP_REST_Request $request ) {
	$form        = $request->get_param( 'form' );
	$definitions = webnex_form_definitions();
	if ( ! isset( $definitions[ $form ] ) ) {
		return webnex_form_reply( false, 'Unknown form.', 404 );
	}
	$def  = $definitions[ $form ];
	$data = $request->get_json_params();
	if ( ! is_array( $data ) ) {
		$data = $request->get_body_params();
	}
	if ( ! is_array( $data ) ) {
		$data = array();
	}

	if ( webnex_rate_limited( $form ) ) {
		return webnex_form_reply( false, 'Too many submissions. Please wait a few minutes and try again.', 429 );
	}
	if ( ! webnex_verify_recaptcha( isset( $data['captchaToken'] ) ? $data['captchaToken'] : '' ) ) {
		return webnex_form_reply( false, 'reCAPTCHA verification failed. Please refresh the page and try again.', 400 );
	}

	$email = sanitize_email( webnex_plain_value( isset( $data[ $def['email_field'] ] ) ? $data[ $def['email_field'] ] : '' ) );
	if ( ! is_email( $email ) ) {
		return webnex_form_reply( false, 'Please provide a valid email address.', 400 );
	}

	$client_email = sanitize_email( webnex_plain_value( isset( $data['clientEmail'] ) ? $data['clientEmail'] : '' ) );
	if ( ! is_email( $client_email ) ) {
		$client_email = $email;
	}
	$name_parts = array();
	foreach ( $def['name_fields'] as $field ) {
		$name_parts[] = webnex_plain_value( isset( $data[ $field ] ) ? $data[ $field ] : '' );
	}
	$name        = trim( implode( ' ', array_filter( $name_parts ) ) );
	$client_name = webnex_plain_value( isset( $data['clientName'] ) ? $data['clientName'] : '' );
	if ( '' === $client_name ) {
		$client_name = $name;
	}

	$admin_to = ! empty( $def['send_to'] ) ? $def['send_to'] : webnex_setting( 'forms_to' );

	if ( 'newsletter' === $form ) {
		list( $admin_subject, $admin_html, $client_subject, $client_html ) = webnex_newsletter_emails( $email, $def );
		$paths  = array();
		$folder = '';
		$names  = array();
	} else {
		list( $paths, $folder, $names ) = ! empty( $def['attachments'] ) && isset( $data['attachments'] )
			? webnex_prepare_attachments( $data['attachments'] )
			: array( array(), '', array() );

		$admin_subject = webnex_fill_plain( $def['admin_subject'], $data );
		$admin_html    = '<h2>' . esc_html( $def['heading'] ) . '</h2>';
		foreach ( $def['sections'] as $section => $fields ) {
			$admin_html .= '<h3>' . esc_html( $section ) . '</h3>';
			foreach ( $fields as $field => $label ) {
				$value       = webnex_html_value( isset( $data[ $field ] ) ? $data[ $field ] : '' );
				$admin_html .= '' === $label
					? '<p>' . $value . '</p>'
					: '<p><strong>' . esc_html( $label ) . ':</strong> ' . $value . '</p>';
			}
		}
		if ( $names ) {
			$admin_html .= '<p><strong>Attachments:</strong> ' . esc_html( implode( ', ', $names ) ) . '</p>';
		}

		$client_subject = webnex_fill_plain( $def['client_subject'], $data );
		$client_html    = '<h2>' . esc_html( $def['client_heading'] ) . '</h2>'
			. '<p>Dear ' . esc_html( $client_name ? $client_name : 'Valued Client' ) . ',</p>'
			. '<p>' . webnex_fill( $def['client_intro'], $data ) . '</p>';
		if ( ! empty( $def['client_details'] ) ) {
			$client_html .= '<h3>' . esc_html( $def['client_details']['title'] ) . '</h3>';
			foreach ( $def['client_details']['fields'] as $field => $label ) {
				$client_html .= '<p><strong>' . esc_html( $label ) . ':</strong> ' . webnex_html_value( isset( $data[ $field ] ) ? $data[ $field ] : '' ) . '</p>';
			}
		}
		$client_html .= '<p>' . esc_html( $def['client_footer'] ) . '</p><p>' . nl2br( esc_html( $def['signoff'] ) ) . '</p>';
	}

	$admin_sent = webnex_send_html_mail( $admin_to, $admin_subject, $admin_html, $email, $paths );
	webnex_cleanup_attachments( $paths, $folder );
	$client_sent = webnex_send_html_mail( $client_email, $client_subject, $client_html );

	$entry_id = wp_insert_post(
		array(
			'post_type'    => 'webnex_form_entry',
			'post_status'  => 'private',
			'post_title'   => wp_slash( $def['label'] . ' — ' . ( $name ? $name . ' (' . $email . ')' : $email ) ),
			'post_content' => wp_slash( $admin_html ),
			'meta_input'   => array(
				'_webnex_form'        => $form,
				'_webnex_form_label'  => $def['label'],
				'_webnex_email'       => $email,
				'_webnex_email_sent'  => $admin_sent ? '1' : '0',
				'_webnex_client_sent' => $client_sent ? '1' : '0',
			),
		),
		true
	);
	$saved = ! is_wp_error( $entry_id ) && $entry_id;

	if ( ! $admin_sent && ! $saved ) {
		return webnex_form_reply( false, 'Sorry, your message could not be sent. Please email us at info@webnexdesigns.com or call ' . WEBNEX_PHONE . '.', 500 );
	}

	return webnex_form_reply( true, $def['success_message'] );
}

function webnex_newsletter_emails( $email, $def ) {
	$safe       = esc_html( $email );
	$paragraphs = '';
	foreach ( preg_split( '/\R\s*\R/', trim( $def['client_intro'] ) ) as $paragraph ) {
		$paragraphs .= '<p style="color: #e0e0e0; font-size: 16px; line-height: 1.7; margin: 0 0 20px;">' . nl2br( esc_html( trim( $paragraph ) ) ) . '</p>';
	}

	$admin_html = '<div style="font-family: \'Inter\', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; border-radius: 16px; overflow: hidden; border: 1px solid rgba(58, 130, 247, 0.2);">'
		. '<div style="background: linear-gradient(135deg, #3444DA 0%, #3A82F7 100%); padding: 32px 24px; text-align: center;">'
		. '<h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.5px;">' . esc_html( $def['heading'] ) . '</h1></div>'
		. '<div style="padding: 32px 24px;">'
		. '<p style="color: #e0e0e0; font-size: 16px; line-height: 1.6; margin: 0 0 16px;">A new visitor has subscribed to the Webnex Designs newsletter.</p>'
		. '<div style="background: rgba(58, 130, 247, 0.08); border: 1px solid rgba(58, 130, 247, 0.2); border-radius: 12px; padding: 20px;">'
		. '<p style="color: #9ca3af; font-size: 13px; margin: 0 0 4px; text-transform: uppercase; letter-spacing: 1px;">Email Address</p>'
		. '<p style="color: #3A82F7; font-size: 18px; font-weight: 600; margin: 0;">' . $safe . '</p></div>'
		. '<p style="color: #6b7280; font-size: 13px; margin: 24px 0 0; text-align: center;">Sent from Webnex Designs Newsletter Signup</p>'
		. '</div></div>';

	$client_html = '<div style="font-family: \'Inter\', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; border-radius: 16px; overflow: hidden; border: 1px solid rgba(58, 130, 247, 0.15);">'
		. '<div style="background: linear-gradient(135deg, #3444DA 0%, #3A82F7 100%); padding: 40px 24px; text-align: center;">'
		. '<img src="https://webnexdesigns.com/Images/logo.png" alt="Webnex Designs" style="height: 50px; margin-bottom: 16px;" />'
		. '<h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.5px;">' . esc_html( $def['client_heading'] ) . '</h1>'
		. '<p style="color: rgba(255,255,255,0.85); font-size: 16px; margin: 12px 0 0;">' . esc_html( $def['client_tagline'] ) . '</p></div>'
		. '<div style="padding: 32px 24px;">'
		. $paragraphs
		. '<div style="text-align: center; margin: 32px 0;"><a href="https://webnexdesigns.com" style="display: inline-block; background: linear-gradient(135deg, #3444DA 0%, #3A82F7 100%); color: #ffffff; text-decoration: none; padding: 14px 36px; border-radius: 50px; font-size: 15px; font-weight: 600; letter-spacing: 0.3px;">' . esc_html( $def['button_text'] ) . '</a></div>'
		. '<hr style="border: none; border-top: 1px solid rgba(255,255,255,0.08); margin: 24px 0;" />'
		. '<p style="color: #6b7280; font-size: 13px; text-align: center; margin: 0; line-height: 1.6;">Webnex Designs — Premium Digital Branding &amp; Development<br/><a href="https://webnexdesigns.com" style="color: #3A82F7; text-decoration: none;">webnexdesigns.com</a></p>'
		. '</div></div>';

	return array(
		webnex_fill_plain( $def['admin_subject'], array( 'email' => $email ) ),
		$admin_html,
		webnex_fill_plain( $def['client_subject'], array( 'email' => $email ) ),
		$client_html,
	);
}
