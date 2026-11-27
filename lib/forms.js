/**
 * Where the website forms send their data.
 *
 * The live site is a static export, so it can't run the old Next.js API
 * routes (app/api/*). With NEXT_PUBLIC_WORDPRESS_URL set, forms post to the
 * "Webnex Headless" WordPress plugin, which sends the emails and saves each
 * submission under "Form entries". Without it (local `npm run dev` only),
 * the old API routes are used.
 */

const WORDPRESS_URL = (process.env.NEXT_PUBLIC_WORDPRESS_URL || "")
  .trim()
  .replace(/\/+$/, "");

const LEGACY_ROUTES = {
  contact: "/api/send-contact-email",
  "package-inquiry": "/api/send-package-inquiry",
  newsletter: "/api/send-newsletter-email",
  "website-brief": "/api/send-website-email",
  "mobile-app-brief": "/api/send-email",
  "logo-brief": "/api/send-logo-email",
};

export function formEndpoint(form) {
  if (WORDPRESS_URL) return `${WORDPRESS_URL}/wp-json/webnex/v1/forms/${form}`;
  return LEGACY_ROUTES[form];
}
