/**
 * Page and site-wide content edited in WordPress (the "Page content" box on
 * each page, and the "Site-wide content" page). The Webnex Headless plugin
 * returns only the values that differ from the text written in the code, as
 * a map { "seo-section/hero:2": "New heading", ... } in `webnex_content`.
 * Components read them through <ContentProvider> (components/content).
 */
import { getPageByPath, rewriteWpUrls } from "./wordpress";

export const SITE_CONTENT_PATH = "/site-content";

function cleanMap(map) {
  if (!map || typeof map !== "object" || Array.isArray(map)) return null;
  const keys = Object.keys(map);
  return keys.length ? rewriteWpUrls(map) : null;
}

/** Edited content for one page, or null when nothing was changed. */
export async function getPageContentMap(path) {
  const page = await getPageByPath(path);
  return cleanMap(page?.webnex_content);
}

/** Edited header, footer, pop-ups and other site-wide content, or null. */
export async function getSiteContentMap() {
  const page = await getPageByPath(SITE_CONTENT_PATH);
  return cleanMap(page?.webnex_content);
}
