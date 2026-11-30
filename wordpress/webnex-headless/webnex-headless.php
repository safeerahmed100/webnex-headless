<?php
/**
 * Plugin Name:       Webnex Headless
 * Description:       Connects this WordPress to the Next.js website (webnexdesigns.com): editable FAQs, automatic site rebuilds when you publish, form emails, and a one-click import of the current site content.
 * Version:           1.2.0
 * Requires at least: 6.3
 * Requires PHP:      7.4
 * Author:            Webnex Designs
 * License:           GPL-2.0-or-later
 * Text Domain:       webnex-headless
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'WEBNEX_HEADLESS_VERSION', '1.2.0' );
define( 'WEBNEX_HEADLESS_FILE', __FILE__ );
define( 'WEBNEX_HEADLESS_DIR', plugin_dir_path( __FILE__ ) );

require_once WEBNEX_HEADLESS_DIR . 'includes/settings.php';
require_once WEBNEX_HEADLESS_DIR . 'includes/fields.php';
require_once WEBNEX_HEADLESS_DIR . 'includes/rebuild.php';
require_once WEBNEX_HEADLESS_DIR . 'includes/frontend.php';
require_once WEBNEX_HEADLESS_DIR . 'includes/forms.php';
require_once WEBNEX_HEADLESS_DIR . 'includes/form-texts.php';
require_once WEBNEX_HEADLESS_DIR . 'includes/importer.php';
require_once WEBNEX_HEADLESS_DIR . 'includes/deploy.php';
require_once WEBNEX_HEADLESS_DIR . 'includes/content.php';
require_once WEBNEX_HEADLESS_DIR . 'includes/admin.php';

register_activation_hook(
	__FILE__,
	function () {
		webnex_register_entry_post_type();
		flush_rewrite_rules( false );
	}
);
