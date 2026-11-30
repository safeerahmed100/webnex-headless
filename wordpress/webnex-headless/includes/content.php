<?php
/**
 * "Page content" fields: every text, link, image and heading level of the
 * website, editable per page (and on the "Site-wide content" page for the
 * header, footer and pop-ups).
 *
 * The list of fields comes from content-schema.json, which the website
 * build generates from its components and publishes with the site. When the
 * developer adds a section, its fields appear here after the next publish.
 *
 * Values are stored as Secure Custom Fields meta. The REST field
 * `webnex_content` gives the website only what differs from the original
 * text, keyed by the ids written in the components.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const WEBNEX_SITE_CONTENT_PATH = '/site-content';

/* ------------------------------------------------------------------ */
/* Schema                                                               */
/* ------------------------------------------------------------------ */

function webnex_content_schema() {
	static $schema = null;
	if ( null !== $schema ) {
		return $schema;
	}
	$schema = array();
	$sources = array();
	$site_dir = webnex_site_dir();
	if ( $site_dir ) {
		$sources[] = $site_dir . '/content-schema.json';
	}
	foreach ( $sources as $file ) {
		if ( is_readable( $file ) ) {
			$data = json_decode( (string) file_get_contents( $file ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
			if ( is_array( $data ) && ! empty( $data['components'] ) ) {
				return $schema = $data;
			}
		}
	}
	$cached = get_transient( 'webnex_content_schema' );
	if ( is_array( $cached ) && ! empty( $cached['components'] ) ) {
		return $schema = $cached;
	}
	$response = wp_remote_get( webnex_site_url() . '/content-schema.json', array( 'timeout' => 15 ) );
	if ( ! is_wp_error( $response ) && 200 === (int) wp_remote_retrieve_response_code( $response ) ) {
		$data = json_decode( wp_remote_retrieve_body( $response ), true );
		if ( is_array( $data ) && ! empty( $data['components'] ) ) {
			set_transient( 'webnex_content_schema', $data, 12 * HOUR_IN_SECONDS );
			return $schema = $data;
		}
	}
	$bundled = WEBNEX_HEADLESS_DIR . 'content-schema.json';
	if ( is_readable( $bundled ) ) {
		$data = json_decode( (string) file_get_contents( $bundled ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		if ( is_array( $data ) ) {
			$schema = $data;
		}
	}
	return $schema;
}

/** Sections (with entries) for a website path, in page order. */
function webnex_content_sections( $path ) {
	$schema = webnex_content_schema();
	if ( empty( $schema['components'] ) ) {
		return array();
	}
	$ids = WEBNEX_SITE_CONTENT_PATH === $path
		? ( $schema['site'] ?? array() )
		: ( $schema['pages'][ $path ] ?? array() );
	$sections = array();
	foreach ( (array) $ids as $id ) {
		if ( ! empty( $schema['components'][ $id ] ) ) {
			$sections[] = array( 'id' => $id ) + $schema['components'][ $id ];
		}
	}
	return $sections;
}

/** Website path of a WordPress page ("/" for the homepage). */
function webnex_post_path( $post_id ) {
	if ( (int) get_option( 'page_on_front' ) === (int) $post_id ) {
		return '/';
	}
	$path = (string) wp_parse_url( get_permalink( $post_id ), PHP_URL_PATH );
	$base = untrailingslashit( (string) wp_parse_url( home_url( '/' ), PHP_URL_PATH ) );
	if ( $base && 0 === strpos( $path, $base ) ) {
		$path = substr( $path, strlen( $base ) );
	}
	$path = '/' . trim( $path, '/' );
	return $path;
}

function webnex_field_name( $key ) {
	return 'wx_' . trim( strtolower( preg_replace( '/[^a-z0-9]+/i', '_', $key ) ), '_' );
}

function webnex_sub_name( $name ) {
	return 'f_' . trim( strtolower( preg_replace( '/[^a-z0-9]+/i', '_', $name ) ), '_' );
}

function webnex_field_key( ...$parts ) {
	return 'field_wx_' . substr( md5( implode( '|', $parts ) ), 0, 16 );
}

/* ------------------------------------------------------------------ */
/* Fields (Secure Custom Fields)                                         */
/* ------------------------------------------------------------------ */

function webnex_scf_field( $path, $entry ) {
	$name    = webnex_field_name( $entry['key'] );
	$key     = webnex_field_key( $path, $entry['key'] );
	$default = isset( $entry['default'] ) ? (string) $entry['default'] : '';
	$label   = $entry['label'];
	switch ( $entry['kind'] ) {
		case 'tag':
			return array(
				'key'          => $key,
				'name'         => $name,
				'label'        => empty( $entry['text'] ) ? $label : $label . ': “' . webnex_short( $entry['text'], 60 ) . '”',
				'type'         => 'select',
				'choices'      => array(
					''   => 'As designed (' . $default . ')',
					'h1' => 'H1 — main page title (one per page)',
					'h2' => 'H2',
					'h3' => 'H3',
					'h4' => 'H4',
					'h5' => 'H5',
					'h6' => 'H6',
					'p'  => 'Not a heading (paragraph)',
				),
				'allow_null'   => 0,
				'wrapper'      => array( 'width' => '30' ),
			);
		case 'image':
		case 'file':
			$preview = 'image' === $entry['kind']
				? '<br><img src="' . esc_url( webnex_site_url() . $default ) . '" alt="" style="max-height:70px;max-width:200px;margin-top:4px;border-radius:4px">'
				: '';
			return array(
				'key'           => $key,
				'name'          => $name,
				'label'         => $label,
				'type'          => 'image' === $entry['kind'] ? 'image' : 'file',
				'return_format' => 'id',
				'preview_size'  => 'medium',
				'library'       => 'all',
				'instructions'  => 'Leave empty to keep the current one: <code>' . esc_html( $default ) . '</code>' . $preview,
			);
		case 'textarea':
			return array(
				'key'         => $key,
				'name'        => $name,
				'label'       => $label,
				'type'        => 'textarea',
				'rows'        => 3,
				'new_lines'   => '',
				'placeholder' => $default,
			);
		default:
			return array(
				'key'         => $key,
				'name'        => $name,
				'label'       => 'url' === $entry['kind'] ? $label . ' (link)' : $label,
				'type'        => 'text',
				'placeholder' => $default,
			);
	}
}

function webnex_scf_repeater( $path, $entry, $label = null ) {
	$subs = array();
	foreach ( $entry['fields'] as $field ) {
		$sub = webnex_scf_field( $path . '|' . $entry['key'], array( 'key' => $field['name'], 'kind' => $field['kind'], 'label' => $field['label'], 'default' => '' ) );
		$sub['name'] = webnex_sub_name( $field['name'] );
		$sub['key']  = webnex_field_key( $path, $entry['key'], $field['name'] );
		if ( 'lines' === $field['kind'] ) {
			$sub['type']         = 'textarea';
			$sub['rows']         = 4;
			$sub['new_lines']    = '';
			$sub['instructions'] = 'One per line.';
		}
		if ( in_array( $field['kind'], array( 'image', 'file' ), true ) ) {
			$sub['instructions'] = 'Leave empty to keep the original image.';
		}
		$subs[] = $sub;
	}
	return array(
		'key'          => webnex_field_key( $path, $entry['key'] ),
		'name'         => webnex_field_name( $entry['key'] ),
		'label'        => $label ? $label : $entry['label'],
		'type'         => 'repeater',
		'layout'       => count( $subs ) > 2 ? 'block' : 'table',
		'button_label' => 'Add item',
		'collapsed'    => $subs ? $subs[0]['key'] : '',
		'sub_fields'   => $subs,
		'instructions' => 'Drag to reorder. Leave the list empty to keep the original items.',
	);
}

function webnex_short( $text, $max ) {
	$text = trim( preg_replace( '/\s+/', ' ', (string) $text ) );
	return mb_strlen( $text ) > $max ? rtrim( mb_substr( $text, 0, $max - 2 ) ) . '…' : $text;
}

/** Tab title: the section's first heading as written on the website. */
function webnex_section_title( $section ) {
	$site_titles = array(
		'shared/header'         => 'Header & menu',
		'shared/footer'         => 'Footer',
		'shared/client-layout'  => 'Contact buttons (phone, WhatsApp, email)',
		'shared/promo-banner'   => 'Welcome offer pop-up',
		'shared/cookie-consent' => 'Cookie notice',
		'shared/inquiry-modal'  => 'Inquiry form pop-up',
	);
	if ( isset( $site_titles[ $section['id'] ] ) ) {
		return $site_titles[ $section['id'] ];
	}
	if ( 0 === strpos( $section['id'], 'lib/' ) ) {
		return $section['label'];
	}
	foreach ( $section['entries'] as $entry ) {
		if ( 'tag' === $entry['kind'] && ! empty( $entry['text'] ) ) {
			return webnex_short( $entry['text'], 40 );
		}
	}
	return $section['label'];
}

/** How many H1 headings the page shows with the levels chosen in WordPress. */
function webnex_count_h1( $post_id, $sections ) {
	$count = 0;
	foreach ( $sections as $section ) {
		foreach ( $section['entries'] as $entry ) {
			if ( 'tag' !== $entry['kind'] ) {
				continue;
			}
			$chosen = (string) get_post_meta( $post_id, webnex_field_name( $entry['key'] ), true );
			if ( 'h1' === ( '' !== $chosen ? $chosen : $entry['default'] ) ) {
				$count++;
			}
		}
	}
	return $count;
}

function webnex_register_content_fields() {
	if ( ! function_exists( 'acf_add_local_field_group' ) || ! is_admin() ) {
		return;
	}
	// Only the page being edited (or saved) gets its fields: keeps admin fast.
	$post_id = 0;
	foreach ( array( 'post', 'post_ID', 'post_id' ) as $param ) {
		if ( ! empty( $_REQUEST[ $param ] ) && is_numeric( $_REQUEST[ $param ] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
			$post_id = (int) $_REQUEST[ $param ]; // phpcs:ignore WordPress.Security.NonceVerification
			break;
		}
	}
	if ( ! $post_id || 'page' !== get_post_type( $post_id ) ) {
		return;
	}
	$path     = webnex_post_path( $post_id );
	$sections = webnex_content_sections( $path );
	if ( ! $sections ) {
		return;
	}
	$intro = 'Each tab is one section of this page, top to bottom. Change any text and click <strong>Update</strong>: the website updates in a few minutes. An empty field keeps the original text.';
	if ( WEBNEX_SITE_CONTENT_PATH !== $path ) {
		$h1 = webnex_count_h1( $post_id, $sections );
		if ( 1 !== $h1 ) {
			$intro .= '<br><strong style="color:#b32d2e">SEO check: this page has ' . ( $h1 ? $h1 . ' H1 headings' : 'no H1 heading' ) . '.</strong> Most pages should have exactly one. Use a "Heading level (SEO)" field to change it.';
		}
	}
	$fields = array(
		array(
			'key'     => webnex_field_key( $path, 'intro' ),
			'name'    => '',
			'label'   => '',
			'type'    => 'message',
			'message' => $intro,
		),
	);
	foreach ( $sections as $section ) {
		$fields[] = array(
			'key'       => webnex_field_key( $path, 'tab', $section['id'] ),
			'label'     => webnex_section_title( $section ),
			'name'      => '',
			'type'      => 'tab',
			'placement' => 'left',
		);
		foreach ( $section['entries'] as $entry ) {
			if ( 'list' === $entry['kind'] ) {
				$fields[] = webnex_scf_repeater( $path, $entry );
			} elseif ( 'group' === $entry['kind'] ) {
				foreach ( $entry['groups'] as $group ) {
					$fields[] = webnex_scf_repeater( $path, $group, $group['label'] );
				}
			} else {
				$fields[] = webnex_scf_field( $path, $entry );
			}
		}
	}
	acf_add_local_field_group(
		array(
			'key'                   => 'group_wx_' . substr( md5( $path ), 0, 12 ),
			'title'                 => WEBNEX_SITE_CONTENT_PATH === $path ? 'Site-wide content (header, footer, pop-ups)' : 'Page content (text, links, images)',
			'fields'                => $fields,
			'location'              => array( array( array( 'param' => 'post', 'operator' => '==', 'value' => (string) $post_id ) ) ),
			'position'              => 'normal',
			'style'                 => 'default',
			'menu_order'            => 0,
			'label_placement'       => 'top',
			'instruction_placement' => 'field',
			'show_in_rest'          => 0,
			'active'                => true,
		)
	);
}
add_action( 'acf/init', 'webnex_register_content_fields', 20 );

/* Pages built from sections are edited in fields, not in the block editor. */
add_filter(
	'use_block_editor_for_post',
	function ( $use, $post ) {
		if ( $post && 'page' === $post->post_type && webnex_content_sections( webnex_post_path( $post->ID ) ) ) {
			return false;
		}
		return $use;
	},
	10,
	2
);

add_action(
	'admin_head-post.php',
	function () {
		global $post;
		if ( $post && 'page' === $post->post_type && webnex_content_sections( webnex_post_path( $post->ID ) ) ) {
			echo '<style>#postdivrich{display:none}</style>';
		}
	}
);

/* ------------------------------------------------------------------ */
/* Reading values (REST field `webnex_content`)                          */
/* ------------------------------------------------------------------ */

function webnex_meta_value( $post_id, $meta_key, $kind ) {
	$value = get_post_meta( $post_id, $meta_key, true );
	if ( in_array( $kind, array( 'image', 'file' ), true ) ) {
		if ( is_numeric( $value ) && (int) $value > 0 ) {
			$url = wp_get_attachment_url( (int) $value );
			return $url ? $url : '';
		}
		return is_string( $value ) ? $value : '';
	}
	return is_scalar( $value ) ? str_replace( "\r\n", "\n", (string) $value ) : '';
}

function webnex_read_rows( $post_id, $entry ) {
	$name  = webnex_field_name( $entry['key'] );
	$count = (int) get_post_meta( $post_id, $name, true );
	$rows  = array();
	for ( $i = 0; $i < $count; $i++ ) {
		$row = array();
		foreach ( $entry['fields'] as $field ) {
			$row[ $field['name'] ] = webnex_meta_value( $post_id, $name . '_' . $i . '_' . webnex_sub_name( $field['name'] ), $field['kind'] );
		}
		$rows[] = $row;
	}
	return $rows;
}

/** Rows as the website's defaults would be stored, to spot unchanged lists. */
function webnex_rows_from_defaults( $entry ) {
	$rows = array();
	foreach ( (array) $entry['defaults'] as $item ) {
		$row = array();
		foreach ( $entry['fields'] as $field ) {
			$value = $item[ $field['name'] ] ?? '';
			if ( in_array( $field['kind'], array( 'image', 'file' ), true ) ) {
				$value = '';
			} elseif ( is_array( $value ) ) {
				$value = implode( "\n", $value );
			}
			$row[ $field['name'] ] = (string) $value;
		}
		$rows[] = $row;
	}
	return $rows;
}

/** Only what differs from the original text, keyed by component key. */
function webnex_content_map( $post_id, $path = null ) {
	$path     = $path ? $path : webnex_post_path( $post_id );
	$sections = webnex_content_sections( $path );
	$map      = array();
	foreach ( $sections as $section ) {
		foreach ( $section['entries'] as $entry ) {
			if ( 'list' === $entry['kind'] ) {
				$rows = webnex_read_rows( $post_id, $entry );
				if ( $rows && $rows !== webnex_rows_from_defaults( $entry ) ) {
					$map[ $entry['key'] ] = $rows;
				}
			} elseif ( 'group' === $entry['kind'] ) {
				$groups = array();
				foreach ( $entry['groups'] as $group ) {
					$rows = webnex_read_rows( $post_id, $group );
					if ( $rows && $rows !== webnex_rows_from_defaults( $group ) ) {
						$groups[ $group['name'] ] = $rows;
					}
				}
				if ( $groups ) {
					$map[ $entry['key'] ] = $groups;
				}
			} else {
				$value = webnex_meta_value( $post_id, webnex_field_name( $entry['key'] ), $entry['kind'] );
				if ( '' !== $value && $value !== (string) ( $entry['default'] ?? '' ) ) {
					$map[ $entry['key'] ] = $value;
				}
			}
		}
	}
	return (object) $map;
}

add_action(
	'rest_api_init',
	function () {
		register_rest_field(
			'page',
			'webnex_content',
			array(
				'get_callback' => function ( $object ) {
					return webnex_content_map( (int) $object['id'] );
				},
				'schema'       => array(
					'description' => 'Website text edited in WordPress (only changed values).',
					'type'        => 'object',
					'context'     => array( 'view' ),
				),
			)
		);
	}
);

/* ------------------------------------------------------------------ */
/* Import: fill the fields with the website's current text              */
/* ------------------------------------------------------------------ */

function webnex_import_content_for_post( $post_id, $path, $overwrite = false ) {
	$written = 0;
	foreach ( webnex_content_sections( $path ) as $section ) {
		foreach ( $section['entries'] as $entry ) {
			$lists = array();
			if ( 'list' === $entry['kind'] ) {
				$lists[] = $entry;
			} elseif ( 'group' === $entry['kind'] ) {
				$lists = $entry['groups'];
			} elseif ( in_array( $entry['kind'], array( 'text', 'textarea', 'url', 'number' ), true ) ) {
				$name = webnex_field_name( $entry['key'] );
				if ( $overwrite || '' === (string) get_post_meta( $post_id, $name, true ) ) {
					update_post_meta( $post_id, $name, wp_slash( (string) $entry['default'] ) );
					update_post_meta( $post_id, '_' . $name, webnex_field_key( $path, $entry['key'] ) );
					$written++;
				}
			}
			foreach ( $lists as $list ) {
				$name = webnex_field_name( $list['key'] );
				if ( ! $overwrite && '' !== (string) get_post_meta( $post_id, $name, true ) ) {
					continue;
				}
				$rows = webnex_rows_from_defaults( $list );
				update_post_meta( $post_id, $name, count( $rows ) );
				update_post_meta( $post_id, '_' . $name, webnex_field_key( $path, $list['key'] ) );
				foreach ( $rows as $i => $row ) {
					foreach ( $list['fields'] as $field ) {
						if ( in_array( $field['kind'], array( 'image', 'file' ), true ) ) {
							continue;
						}
						$sub = $name . '_' . $i . '_' . webnex_sub_name( $field['name'] );
						update_post_meta( $post_id, $sub, wp_slash( $row[ $field['name'] ] ) );
						update_post_meta( $post_id, '_' . $sub, webnex_field_key( $path, $list['key'], $field['name'] ) );
					}
				}
				$written++;
			}
		}
	}
	return $written;
}

/** Makes sure the "Site-wide content" page exists; returns its ID. */
function webnex_ensure_site_content_page() {
	$page = get_page_by_path( ltrim( WEBNEX_SITE_CONTENT_PATH, '/' ), OBJECT, 'page' );
	if ( $page && 'trash' !== $page->post_status ) {
		if ( 'publish' !== $page->post_status ) {
			wp_update_post( array( 'ID' => $page->ID, 'post_status' => 'publish' ) );
		}
		return (int) $page->ID;
	}
	$id = wp_insert_post(
		array(
			'post_type'   => 'page',
			'post_status' => 'publish',
			'post_title'  => 'Site-wide content (header, footer, pop-ups)',
			'post_name'   => ltrim( WEBNEX_SITE_CONTENT_PATH, '/' ),
			'menu_order'  => -1,
			'meta_input'  => array( '_yoast_wpseo_meta-robots-noindex' => '1' ),
		),
		true
	);
	return is_wp_error( $id ) ? 0 : (int) $id;
}
