import { readFileSync } from "node:fs";
import { join } from "node:path";
import { CODE_ROUTES } from "@/lib/site-routes";
import {
  getAllPages,
  getAllPosts,
  getExtraPages,
  siteUrl,
} from "@/lib/wordpress";

// Built once per deploy as /sitemap.xml (replaces the old hand-written file).
export const dynamic = "force-static";

const toDate = (gmt) => (gmt ? new Date(gmt.endsWith("Z") ? gmt : `${gmt}Z`) : undefined);

const isNoindex = (yoast) => yoast?.robots?.index === "noindex";

// Pages that robots.txt blocks never go in the sitemap (Search Console reports
// "Submitted URL blocked by robots.txt" otherwise).
const blockedPrefixes = (() => {
  try {
    return readFileSync(join(process.cwd(), "public", "robots.txt"), "utf8")
      .split(/\r?\n/)
      .map((line) => /^\s*Disallow:\s*(\/\S*)/i.exec(line)?.[1])
      .filter(Boolean)
      .map((path) => path.replace(/\/+$/, ""));
  } catch {
    return [];
  }
})();
const isBlocked = (path) =>
  blockedPrefixes.some((prefix) => prefix && (path === prefix || path.startsWith(`${prefix}/`)));

export default async function sitemap() {
  const [pages, posts, extraPages] = await Promise.all([
    getAllPages(),
    getAllPosts(),
    getExtraPages(),
  ]);
  const pageByPath = new Map(pages.map((page) => [page.path, page]));

  const codeEntries = CODE_ROUTES.filter(
    (route) => route.sitemap !== false && !route.virtual
  )
    .filter((route) => route.path !== "/blog" || posts.length > 0)
    .filter((route) => !isNoindex(pageByPath.get(route.path)?.yoast_head_json))
    .map((route) => ({
      url: siteUrl(route.path),
      lastModified: toDate(pageByPath.get(route.path)?.modified_gmt),
      priority: route.priority,
    }));

  const extraEntries = extraPages
    .filter((page) => !isNoindex(page.yoast_head_json))
    .map((page) => ({
      url: siteUrl(page.path),
      lastModified: toDate(page.modified_gmt),
      priority: 0.6,
    }));

  const postEntries = posts
    .filter((post) => !isNoindex(post.yoast))
    .map((post) => ({
      url: siteUrl(post.path),
      lastModified: post.modified ? new Date(post.modified) : undefined,
      priority: 0.6,
    }));

  return [...codeEntries, ...extraEntries, ...postEntries].filter(
    (entry) => !isBlocked(new URL(entry.url).pathname.replace(/\/+$/, "") || "/")
  );
}
