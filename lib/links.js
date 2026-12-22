/**
 * Internal page links with the trailing slash the site uses ("/about-us" ->
 * "/about-us/"), so visitors and Google go straight to the page instead of
 * through a redirect. Also applied to links typed in WordPress.
 * External links, mailto:, tel:, "#…" and files ("/brochure.pdf") are left as they are.
 */
export function withSlash(href) {
  if (typeof href !== "string") return href;
  const match = /^(\/(?!\/)[^?#]*)([?#].*)?$/.exec(href);
  if (!match) return href;
  const [, path, rest = ""] = match;
  if (path.endsWith("/") || /\.[a-z0-9]{2,5}$/i.test(path)) return href;
  return `${path}/${rest}`;
}
