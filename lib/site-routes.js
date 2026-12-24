/**
 * Pages that are built from code (app/ folder). Used by the sitemap and to
 * stop the WordPress catch-all route from generating a page that already
 * exists. Add a line here whenever you add a new page under app/.
 *
 * `sitemap: false` keeps a page out of sitemap.xml (it is still built).
 */
export const CODE_ROUTES = [
  { path: "/", priority: 1.0 },
  { path: "/about-us", priority: 0.8 },
  { path: "/packages", priority: 0.9 },
  { path: "/portfolio", priority: 0.8 },
  { path: "/contact-us", priority: 0.7 },
  { path: "/services/website-development", priority: 0.85 },
  { path: "/services/app-design", priority: 0.8 },
  { path: "/services/app-development", priority: 0.85 },
  { path: "/services/ecommerce", priority: 0.85 },
  { path: "/services/seo", priority: 0.9 },
  { path: "/services/digital-marketing", priority: 0.9 },
  { path: "/services/copywriting", priority: 0.75 },
  { path: "/services/logo-design", priority: 0.8 },
  { path: "/services/illustration", priority: 0.7 },
  { path: "/services/merchandise-design", priority: 0.7 },
  { path: "/services/marketing-collateral", priority: 0.7 },
  { path: "/services/motion-graphics", priority: 0.7 },
  { path: "/services/game-development", priority: 0.7 },
  { path: "/services/cloud-computing", priority: 0.7 },
  { path: "/services/blockchain-development", priority: 0.7 },
  { path: "/services/video-editing", priority: 0.7 },
  { path: "/services/ai-development", priority: 0.7 },
  { path: "/services/branding-services", priority: 0.7 },
  { path: "/blog", priority: 0.7 },
  { path: "/cookies-policy", sitemap: false },
  { path: "/privacy-policy", sitemap: false },
  { path: "/terms-and-conditions", sitemap: false },
  { path: "/logo-brief-form", sitemap: false },
  { path: "/mobile-app-brief-form", sitemap: false },
  { path: "/website-design-brief-form", sitemap: false },
  // Parent page in WordPress for the service pages; there is no /services page on the site.
  { path: "/services", sitemap: false, virtual: true },
  // WordPress page that holds the header, footer and pop-up content.
  { path: "/site-content", sitemap: false, virtual: true },
];

export const CODE_ROUTE_PATHS = new Set(CODE_ROUTES.map((route) => route.path));
