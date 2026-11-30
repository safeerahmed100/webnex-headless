"use client";

/**
 * Editable content runtime.
 *
 * Every piece of text, link and image in the section components is read
 * through these helpers with its original value as the fallback:
 *
 *   const ct = useCt();
 *   <h2>{ct("seo-section/hero:3", "SEO Services")}</h2>
 *
 * The page (and the root layout, for site-wide parts) passes the values
 * edited in WordPress to <ContentProvider>. Anything not edited keeps the
 * text written in the code, so a missing or empty field never blanks the page.
 *
 * Keys are stable ids written into the components by scripts/content
 * (see docs/EDITABLE-CONTENT.md); the list of keys lives in public/content-schema.json.
 */

import { createContext, createElement, useContext, useMemo } from "react";
import { motion } from "framer-motion";

const ContentContext = createContext({});

export function ContentProvider({ content, children }) {
  const parent = useContext(ContentContext);
  const value = useMemo(
    () => (content && Object.keys(content).length ? { ...parent, ...content } : parent),
    [parent, content]
  );
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

/** Returns ct(key, fallback): the edited value for key, else the fallback. */
export function useCt() {
  const content = useContext(ContentContext);
  return (key, fallback) => {
    const value = content[key];
    if (value === undefined || value === null || value === "") return fallback;
    if (typeof fallback === "number") {
      const number = Number(value);
      return Number.isFinite(number) ? number : fallback;
    }
    return typeof value === "string" ? value : fallback;
  };
}

// Pictures and files: a new item with none chosen borrows one from the
// original items instead of showing a broken image.
const ASSET = /\.(png|jpe?g|webp|gif|svg|avif|ico|mp4|webm|pdf)(\?.*)?$/i;

function mergeValue(edited, fallback, isNew) {
  if (Array.isArray(fallback) || (isNew && Array.isArray(edited))) {
    const lines = Array.isArray(edited)
      ? edited
      : typeof edited === "string"
        ? edited.split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
        : null;
    if (lines && lines.length) return lines;
    return isNew ? [] : fallback;
  }
  if (edited === undefined || edited === null || edited === "") {
    return isNew && typeof fallback === "string" && !ASSET.test(fallback) ? "" : fallback;
  }
  if (typeof fallback === "number") {
    const number = Number(edited);
    return Number.isFinite(number) ? number : fallback;
  }
  return edited;
}

/**
 * A list (features, testimonials, stats…) that can be edited, reordered,
 * extended or shortened in WordPress. Items added in WordPress borrow the
 * non-text parts (icons, colours) from the original items in turn.
 */
export function useContentList(key, defaults) {
  const content = useContext(ContentContext);
  const rows = content[key];
  return useMemo(() => mergeList(rows, defaults), [rows, defaults]);
}

/** Lists grouped by category ({ logo: [...], web: [...] }), each editable. */
export function useContentListGroup(key, defaults) {
  const content = useContext(ContentContext);
  const groups = content[key];
  return useMemo(() => {
    if (!groups || typeof groups !== "object") return defaults;
    const merged = { ...defaults };
    for (const name of Object.keys(defaults)) {
      if (Array.isArray(defaults[name])) merged[name] = mergeList(groups[name], defaults[name]);
    }
    return merged;
  }, [groups, defaults]);
}

function mergeList(rows, defaults) {
  {
    if (!Array.isArray(rows) || rows.length === 0 || !Array.isArray(defaults) || !defaults.length) {
      return defaults;
    }
    return rows.map((row, index) => {
      const isNew = index >= defaults.length;
      const base = defaults[index % defaults.length];
      if (base === null || typeof base !== "object" || Array.isArray(base)) {
        return mergeValue(row?.value, base, isNew);
      }
      const item = { ...base };
      for (const field of Object.keys(row || {})) {
        if (field in base) item[field] = mergeValue(row[field], base[field], isNew);
      }
      if (isNew) {
        for (const field of Object.keys(base)) {
          if (!(field in (row || {})) && typeof base[field] === "string" && !ASSET.test(base[field])) item[field] = "";
        }
      }
      return item;
    });
  }
}

const HEADING_TAGS = /^(h[1-6]|p|div)$/;

/**
 * A heading whose level (h1–h6) can be changed in WordPress for SEO without
 * changing how it looks.
 */
export function HeadingTag({ ck, tag, animated, ...props }) {
  const content = useContext(ContentContext);
  const edited = content[ck];
  const chosen = typeof edited === "string" && HEADING_TAGS.test(edited) ? edited : tag;
  return createElement(animated ? motion[chosen] : chosen, props);
}
