<?php
/**
 * Custom fields (needs the free "Secure Custom Fields" plugin, or ACF PRO).
 *
 * FAQs: a repeater on every page. The Next.js site reads it through the
 * REST API (`acf.faqs`) and shows it in that page's FAQ section. When it is
 * empty, the site keeps the FAQs that are built into the code.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function webnex_register_fields() {
	if ( ! function_exists( 'acf_add_local_field_group' ) ) {
		return;
	}

	acf_add_local_field_group(
		array(
			'key'          => 'group_webnex_faqs',
			'title'        => 'FAQs',
			'fields'       => array(
				array(
					'key'          => 'field_webnex_faqs',
					'label'        => 'FAQs',
					'name'         => 'faqs',
					'type'         => 'repeater',
					'instructions' => 'Questions for the FAQ section of this page (Home, About Us, Contact Us, Packages and the service pages have one). Leave empty to keep the FAQs built into the website. Changes go live after you click Update.',
					'layout'       => 'block',
					'button_label' => 'Add FAQ',
					'collapsed'    => 'field_webnex_faq_question',
					'sub_fields'   => array(
						array(
							'key'      => 'field_webnex_faq_question',
							'label'    => 'Question',
							'name'     => 'question',
							'type'     => 'text',
							'required' => 1,
						),
						array(
							'key'       => 'field_webnex_faq_answer',
							'label'     => 'Answer',
							'name'      => 'answer',
							'type'      => 'textarea',
							'rows'      => 4,
							'new_lines' => '',
							'required'  => 1,
						),
					),
				),
			),
			'location'     => array(
				array(
					array(
						'param'    => 'post_type',
						'operator' => '==',
						'value'    => 'page',
					),
				),
			),
			'position'     => 'normal',
			'style'        => 'default',
			'menu_order'   => 20,
			'show_in_rest' => 1,
			'active'       => true,
		)
	);
}
add_action( 'acf/init', 'webnex_register_fields' );

/** Repeater rows in the raw post meta format Secure Custom Fields / ACF use. */
function webnex_faq_meta( $faqs ) {
	$faqs = array_values(
		array_filter(
			(array) $faqs,
			function ( $faq ) {
				return ! empty( $faq['question'] ) && ! empty( $faq['answer'] );
			}
		)
	);
	if ( ! $faqs ) {
		return array();
	}

	$meta = array(
		'faqs'  => count( $faqs ),
		'_faqs' => 'field_webnex_faqs',
	);
	foreach ( $faqs as $i => $faq ) {
		$meta[ "faqs_{$i}_question" ]  = $faq['question'];
		$meta[ "_faqs_{$i}_question" ] = 'field_webnex_faq_question';
		$meta[ "faqs_{$i}_answer" ]    = $faq['answer'];
		$meta[ "_faqs_{$i}_answer" ]   = 'field_webnex_faq_answer';
	}
	return $meta;
}
