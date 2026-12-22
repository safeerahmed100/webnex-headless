/**
 * WordPress (headless CMS) data layer.
 *
 * Everything here runs at BUILD time (`next build` with `output: "export"`),
 * so the live site stays a plain static export on cPanel.
 *
 * Behaviour:
 * - NEXT_PUBLIC_WORDPRESS_URL not set  -> WordPress is skipped and every page
 *   uses the content/SEO hardcoded in the components (local dev, first builds).
 * - NEXT_PUBLIC_WORDPRESS_URL set      -> content comes from WordPress. If
 *   WordPress can't be reached the build FAILS on purpose, so a half-empty
 *   site (e.g. missing blog posts) is never deployed over the live one.
 *
 * WordPress requirements: Yoast SEO, Secure Custom Fields and the
 * "webnex-headless" plugin from /wordpress in this repo.
 */

import http from "node:http";
import https from "node:https";
import { CODE_ROUTE_PATHS } from "./site-routes";

const trimSlash = (value) => (value || "").trim().replace(/\/+$/, "");

export const WP_URL = trimSlash(process.env.NEXT_PUBLIC_WORDPRESS_URL);
export const SITE_URL =
  trimSlash(process.env.NEXT_PUBLIC_SITE_URL) || "https://webnexdesigns.com";

export const DEFAULT_OG_IMAGE = `${SITE_URL}/Website/WebnexDesignsAppDevelopment/mobile-app.png`;

export function isWordPressEnabled() {
  return Boolean(WP_URL);
}

/* ------------------------------------------------------------------ */
/* Fetching                                                            */
/* ------------------------------------------------------------------ */

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Plain Node HTTP request (not Next's patched fetch), so WordPress data is
 * never served from Next's build cache: every build gets fresh content.
 */
function requestJson(url, redirectsLeft = 5) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith("https:") ? https : http;
    const req = client.get(
      url,
      {
        headers: {
          Accept: "application/json",
          "User-Agent": "WebnexDesigns-NextBuild/1.0",
        },
        timeout: 30000,
      },
      (res) => {
        const status = res.statusCode || 0;
        if ([301, 302, 303, 307, 308].includes(status) && res.headers.location) {
          res.resume();
          if (redirectsLeft <= 0) return reject(new Error("Too many redirects"));
          const next = new URL(res.headers.location, url).toString();
          return resolve(requestJson(next, redirectsLeft - 1));
        }
        let body = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => {
          if (status < 200 || status >= 300) {
            return reject(new Error(`HTTP ${status}`));
          }
          try {
            resolve({
              data: JSON.parse(body.replace(/^﻿/, "")),
              headers: res.headers,
            });
          } catch {
            reject(
              new Error(
                "Response was not JSON (is the WordPress REST API blocked by a security plugin or firewall?)"
              )
            );
          }
        });
      }
    );
    req.on("timeout", () => req.destroy(new Error("Timed out after 30s")));
    req.on("error", reject);
  });
}

async function wpFetch(route, attempts = 6) {
  const url = `${WP_URL}/wp-json${route}`;
  let lastError;

  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const { data, headers } = await requestJson(url);
      const totalPages = Number(headers["x-wp-totalpages"] || 1);
      return { data, totalPages };
    } catch (error) {
      lastError = error;
      // The hosting firewall sometimes refuses GitHub for a minute or two:
      // wait 10, 20, 30, 40, 50 s before giving up.
      if (attempt < attempts) await sleep(10000 * attempt);
    }
  }

  throw new Error(
    `[wordpress] Could not load ${url} (${lastError?.message}). ` +
      "Check that WordPress is online and NEXT_PUBLIC_WORDPRESS_URL is correct. " +
      "The build stops here so an incomplete site is never deployed."
  );
}

/** Loads every item of a collection endpoint, following WordPress pagination. */
async function fetchAll(endpoint, params = {}) {
  const items = [];
  let page = 1;
  let totalPages = 1;

  do {
    const query = new URLSearchParams({
      ...params,
      per_page: "100",
      page: String(page),
    });
    const result = await wpFetch(`${endpoint}?${query}`);
    if (!Array.isArray(result.data)) break;
    items.push(...result.data);
    totalPages = result.totalPages;
    page++;
  } while (page <= totalPages);

  return items;
}

/* ------------------------------------------------------------------ */
/* URL helpers                                                         */
/* ------------------------------------------------------------------ */

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Links that point at the WordPress install but are really pages of the main
// site (canonicals, og:url, schema ids, links inside post content). Files and
// API calls (wp-content, wp-includes, wp-json, wp-admin) keep the CMS address.
const WP_PAGE_LINK = WP_URL
  ? new RegExp(
      `${escapeRegExp(WP_URL)}(?!/wp-content/|/wp-includes/|/wp-json|/wp-admin)`,
      "g"
    )
  : null;

/** Rewrites CMS page links to the public site address, deeply. */
export function rewriteWpUrls(value) {
  if (!WP_PAGE_LINK) return value;
  if (typeof value === "string") return value.replace(WP_PAGE_LINK, SITE_URL);
  if (Array.isArray(value)) return value.map(rewriteWpUrls);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, rewriteWpUrls(item)])
    );
  }
  return value;
}

const WP_BASE_PATH = WP_URL ? new URL(WP_URL).pathname.replace(/\/+$/, "") : "";

/** "/services/seo/" -> "/services/seo", "" -> "/" */
export function normalizePath(path) {
  let clean = decodeURIComponent(path || "/").split(/[?#]/)[0];
  if (WP_BASE_PATH && clean.startsWith(WP_BASE_PATH)) {
    clean = clean.slice(WP_BASE_PATH.length);
  }
  clean = `/${clean}`.replace(/\/{2,}/g, "/").replace(/\/+$/, "");
  return clean || "/";
}

function linkToPath(link) {
  try {
    return normalizePath(new URL(link).pathname);
  } catch {
    return null;
  }
}

/** Absolute public URL for a site path, matching `trailingSlash: true`. */
export function siteUrl(path = "/") {
  const clean = normalizePath(path);
  return clean === "/" ? `${SITE_URL}/` : `${SITE_URL}${clean}/`;
}

const ENTITIES = {
  "&amp;": "&",
  "&quot;": '"',
  "&#039;": "'",
  "&#39;": "'",
  "&apos;": "'",
  "&lt;": "<",
  "&gt;": ">",
  "&nbsp;": " ",
  "&#8211;": "–",
  "&#8212;": "—",
  "&#8216;": "‘",
  "&#8217;": "’",
  "&#8220;": "“",
  "&#8221;": "”",
  "&#8230;": "…",
  "&hellip;": "…",
};

/** Turns WordPress' HTML-encoded titles into plain text. */
export function decodeEntities(text) {
  if (typeof text !== "string") return text;
  return text
    .replace(/&#x([0-9a-f]+);/gi, (match, hex) =>
      String.fromCodePoint(parseInt(hex, 16))
    )
    .replace(/&#(\d+);/g, (match, code) =>
      ENTITIES[match] ?? String.fromCodePoint(Number(code))
    )
    .replace(/&[a-z]+;/gi, (match) => ENTITIES[match.toLowerCase()] ?? match);
}

/** "2026-11-27T10:00:00" -> "November 2026" */
export function formatMonthYear(dateGmt) {
  if (!dateGmt) return "";
  const date = new Date(dateGmt.endsWith("Z") ? dateGmt : `${dateGmt}Z`);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** "2026-11-27T10:00:00Z" -> "November 27, 2026" */
export function formatDate(iso) {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function stripTags(html) {
  return decodeEntities((html || "").replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

/* ------------------------------------------------------------------ */
/* Pages                                                               */
/* ------------------------------------------------------------------ */

const PAGE_FIELDS =
  "id,slug,link,parent,title,content,date_gmt,modified_gmt,yoast_head_json,acf,webnex_content";

let pagesPromise;

/** All published WordPress pages (cached for the whole build). */
export function getAllPages() {
  if (!WP_URL) return Promise.resolve([]);
  if (!pagesPromise) {
    pagesPromise = fetchAll("/wp/v2/pages", { _fields: PAGE_FIELDS }).then(
      (pages) =>
        pages.map((page) => ({ ...page, path: linkToPath(page.link) }))
    );
  }
  return pagesPromise;
}

/** The WordPress page whose permalink matches a site path, or null. */
export async function getPageByPath(path) {
  const target = normalizePath(path);
  const pages = await getAllPages();
  return pages.find((page) => page.path === target) || null;
}

/**
 * WordPress pages that have no page in the code (built by app/[...slug]).
 * The homepage, code pages and blog paths are left out.
 */
export async function getExtraPages() {
  const pages = await getAllPages();
  return pages.filter(
    (page) =>
      page.path &&
      page.path !== "/" &&
      !CODE_ROUTE_PATHS.has(page.path) &&
      !page.path.startsWith("/blog/") &&
      !page.path.startsWith("/newsletter")
  );
}

/** The page's main content as HTML (links rewritten), or "" if empty. */
export async function getPageContent(path) {
  const page = await getPageByPath(path);
  const html = page?.content?.rendered || "";
  return stripTags(html) ? rewriteWpUrls(html) : "";
}

/* ------------------------------------------------------------------ */
/* FAQs (Secure Custom Fields repeater "faqs" with question / answer)  */
/* ------------------------------------------------------------------ */

/**
 * FAQs for a page in the shape the FAQ components use, or null when the
 * page has none in WordPress (the component then shows its built-in FAQs).
 */
export async function getFaqs(path) {
  const page = await getPageByPath(path);
  const rows = page?.acf?.faqs;
  if (!Array.isArray(rows)) return null;

  const items = rows
    .map((row) => ({
      question: decodeEntities((row?.question || "").trim()),
      answer: decodeEntities((row?.answer || "").trim()),
    }))
    .filter((row) => row.question && row.answer)
    .map((row, index) => ({ id: index + 1, ...row }));

  return items.length ? items : null;
}

/* ------------------------------------------------------------------ */
/* Blog posts                                                          */
/* ------------------------------------------------------------------ */

let postsPromise;

function normalizePost(post) {
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  const terms = post._embedded?.["wp:term"] || [];
  const categories = (terms[0] || []).filter(
    (term) =>
      term && term.taxonomy === "category" && term.slug !== "uncategorized"
  );
  const author = post._embedded?.author?.[0];

  return {
    id: post.id,
    slug: post.slug,
    path: `/blog/${post.slug}`,
    title: decodeEntities(post.title?.rendered || ""),
    excerpt: stripTags(post.excerpt?.rendered || ""),
    content: rewriteWpUrls(post.content?.rendered || ""),
    date: post.date_gmt ? `${post.date_gmt}Z` : post.date,
    modified: post.modified_gmt ? `${post.modified_gmt}Z` : post.modified,
    image:
      media && media.source_url
        ? {
            url: media.source_url,
            alt: media.alt_text || decodeEntities(post.title?.rendered || ""),
            width: media.media_details?.width,
            height: media.media_details?.height,
          }
        : null,
    categories: categories.map((term) => decodeEntities(term.name)),
    author: author?.name || null,
    yoast: post.yoast_head_json || null,
  };
}

/** All published posts, newest first (cached for the whole build). */
export function getAllPosts() {
  if (!WP_URL) return Promise.resolve([]);
  if (!postsPromise) {
    postsPromise = fetchAll("/wp/v2/posts", {
      _embed: "wp:featuredmedia,wp:term,author",
      orderby: "date",
      order: "desc",
    }).then((posts) => posts.map(normalizePost));
  }
  return postsPromise;
}

export async function getPostBySlug(slug) {
  const posts = await getAllPosts();
  return posts.find((post) => post.slug === slug) || null;
}

/* ------------------------------------------------------------------ */
/* SEO (Yoast)                                                         */
/* ------------------------------------------------------------------ */

function robotsFromYoast(robots) {
  if (!robots) return undefined;
  const value = (key) => {
    const raw = robots[key];
    if (typeof raw !== "string") return undefined;
    const parsed = raw.includes(":") ? raw.split(":").pop() : raw;
    return /^-?\d+$/.test(parsed) ? Number(parsed) : parsed;
  };
  const result = {
    index: robots.index !== "noindex",
    follow: robots.follow !== "nofollow",
  };
  for (const key of ["max-snippet", "max-image-preview", "max-video-preview"]) {
    const parsed = value(key);
    if (parsed !== undefined) result[key] = parsed;
  }
  return result;
}

const compact = (object) =>
  Object.fromEntries(
    Object.entries(object).filter(
      ([, value]) =>
        value !== undefined &&
        value !== null &&
        value !== "" &&
        !(Array.isArray(value) && value.length === 0)
    )
  );

/**
 * Turns Yoast's `yoast_head_json` into Next.js metadata. Anything Yoast
 * doesn't provide is taken from `fallback` (the metadata hardcoded today).
 */
export function metadataFromYoast(yoastRaw, fallback = {}) {
  if (!yoastRaw) return fallback;
  const yoast = rewriteWpUrls(yoastRaw);

  const title = decodeEntities(yoast.title) || fallback.title;
  const description = decodeEntities(yoast.description) || fallback.description;

  const images = Array.isArray(yoast.og_image)
    ? yoast.og_image
        .filter((image) => image && image.url)
        .map((image) =>
          compact({
            url: image.url,
            width: image.width,
            height: image.height,
            type: image.type,
          })
        )
    : [];

  const openGraph = compact({
    ...(fallback.openGraph || {}),
    type: yoast.og_type === "article" ? "article" : "website",
    title: decodeEntities(yoast.og_title) || title,
    description: decodeEntities(yoast.og_description) || description,
    url: yoast.og_url,
    siteName: yoast.og_site_name,
    locale: yoast.og_locale,
    images: images.length
      ? images
      : fallback.openGraph?.images || [{ url: DEFAULT_OG_IMAGE }],
    publishedTime: yoast.article_published_time,
    modifiedTime: yoast.article_modified_time,
  });

  const twitter = compact({
    card: yoast.twitter_card || "summary_large_image",
    title: decodeEntities(yoast.twitter_title) || openGraph.title,
    description: decodeEntities(yoast.twitter_description) || openGraph.description,
    images: yoast.twitter_image ? [yoast.twitter_image] : openGraph.images,
  });

  return compact({
    ...fallback,
    title,
    description,
    alternates: yoast.canonical
      ? { ...(fallback.alternates || {}), canonical: yoast.canonical }
      : fallback.alternates,
    robots: robotsFromYoast(yoast.robots) || fallback.robots,
    openGraph,
    twitter,
  });
}

/** Metadata for a site path: Yoast data from WordPress, else the fallback. */
export async function getSeoMetadata(path, fallback = {}) {
  const page = await getPageByPath(path);
  return metadataFromYoast(page?.yoast_head_json, fallback);
}

/** Yoast's schema.org graph for a site path (links rewritten), or null. */
// Yoast lists the WordPress parent page "Services" in each service page's
// breadcrumb, but the website has no /services/ page (it returns 403).
// Leave that step out: Home > SEO instead of Home > Services > SEO.
function dropMissingCrumbs(schema) {
  const missing = new Set([siteUrl("/services"), `${SITE_URL}/services`]);
  for (const node of Array.isArray(schema?.["@graph"]) ? schema["@graph"] : []) {
    if (node?.["@type"] !== "BreadcrumbList" || !Array.isArray(node.itemListElement)) continue;
    node.itemListElement = node.itemListElement
      .filter((item) => !missing.has(item?.item))
      .map((item, index) => ({ ...item, position: index + 1 }));
  }
  return schema;
}

export async function getSchema(path) {
  const page = await getPageByPath(path);
  const schema = page?.yoast_head_json?.schema;
  return schema ? dropMissingCrumbs(rewriteWpUrls(schema)) : null;
}
