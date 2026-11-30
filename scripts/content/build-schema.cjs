#!/usr/bin/env node
/**
 * Builds public/content-schema.json: every editable item in the components
 * (key, kind, label, original value), grouped by section, plus which
 * sections each page shows. Runs automatically before every build
 * ("prebuild"); WordPress reads the deployed copy to create its fields.
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const babelParser = require("@babel/parser");
const traverse = require("@babel/traverse").default;
const t = require("@babel/types");
const C = require("./content-rules.cjs");

const ROOT = path.resolve(__dirname, "../..");
const COMPONENTS = path.join(ROOT, "components");
const APP = path.join(ROOT, "app");
const OUT = path.join(ROOT, "public", "content-schema.json");

const parse = (file) =>
  babelParser.parse(fs.readFileSync(file, "utf8"), { sourceType: "module", plugins: ["jsx"] });

const human = (id) =>
  id
    .split("/")
    .pop()
    .replace(/[-_]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (c) => c.toUpperCase());

const ELEMENT_LABELS = [
  [/^(HeadingTag|h[1-6]|motion\.h[1-6])$/, "Heading"],
  [/^(p|motion\.p)$/, "Paragraph"],
  [/^(button|motion\.button|Button|Link|a|motion\.a)$/, "Button / link text"],
  [/^(li|motion\.li)$/, "List item"],
  [/^label$/, "Form label"],
  [/^option$/, "Dropdown option"],
  [/^(blockquote)$/, "Quote"],
];
const ATTR_LABELS = {
  alt: "Image description (alt text)",
  placeholder: "Placeholder",
  title: "Tooltip / title",
  "aria-label": "Screen-reader label",
  href: "Link URL",
  src: "Image",
  poster: "Video cover image",
  packageName: "Package name (quote form)",
  packagePrice: "Package price (quote form)",
};

function kindFor(name, value) {
  if (typeof value === "number") return "number";
  if (C.URL_KEY.test(name)) return "url";
  if (C.IMAGE_KEY.test(name) || name === "poster") {
    return /\.(png|jpe?g|gif|webp|svg|avif)(\?|$)/i.test(value || "") ? "image" : "file";
  }
  return (value || "").length > 90 || /\n/.test(value || "") ? "textarea" : "text";
}

function labelForCall(callPath) {
  const parent = callPath.parentPath;
  if (parent.isJSXExpressionContainer()) {
    const holder = parent.parentPath;
    if (holder.isJSXAttribute()) return { label: ATTR_LABELS[holder.node.name.name] || human(holder.node.name.name), name: holder.node.name.name };
    if (holder.isJSXElement()) {
      const el = C.jsxName(holder.node.openingElement.name);
      const hit = ELEMENT_LABELS.find(([re]) => re.test(el));
      return { label: hit ? hit[1] : "Text", name: "text" };
    }
  }
  if (parent.isObjectProperty()) {
    const key = C.propKey(parent.node);
    return { label: human(key), name: key };
  }
  if (parent.isArrayExpression()) return { label: "List item", name: "item" };
  if (parent.isConditionalExpression() || parent.isLogicalExpression()) return { label: "Text (shown in some states)", name: "text" };
  return { label: "Text", name: "text" };
}

/** Value of an array/object literal, keeping only content fields. */
function listDefaults(node) {
  return node.elements.map((el) => {
    if (t.isStringLiteral(el)) return el.value;
    const item = {};
    for (const prop of el.properties) {
      if (!t.isObjectProperty(prop)) continue;
      const key = C.propKey(prop);
      const value = C.literalValue(prop.value);
      if (value !== undefined && C.isContentKey(key, typeof value === "string" ? value : undefined, el)) item[key] = value;
    }
    return item;
  });
}

/** The words a heading shows, for labels in WordPress ("Best SEO Agency"). */
function headingText(elementPath) {
  const parts = [];
  elementPath.traverse({
    JSXText(q) {
      const text = C.cleanJSXText(q.node.value);
      if (text) parts.push(text);
    },
    CallExpression(q) {
      const [key, value] = q.node.arguments;
      if (t.isIdentifier(q.node.callee, { name: "ct" }) && t.isStringLiteral(key) && t.isStringLiteral(value)) parts.push(value.value);
    },
  });
  return parts.join(" ").replace(/\s+/g, " ").trim();
}

function listEntry(key, node, label) {
  const spec = C.listSpec(node);
  if (!spec) return null;
  if (spec.kind === "strings") {
    return { key, kind: "list", label, fields: [{ name: "value", kind: "text", label: "Text" }], defaults: node.elements.map((e) => ({ value: e.value })) };
  }
  const defaults = listDefaults(node);
  return {
    key,
    kind: "list",
    label,
    fields: spec.fields.map((f) => ({
      name: f.name,
      kind: f.kind === "lines" ? "lines" : f.kind === "number" ? "number" : kindFor(f.name, defaults.find((d) => typeof d[f.name] === "string")?.[f.name]),
      label: human(f.name),
    })),
    defaults,
  };
}

function scanComponent(file) {
  const ast = parse(file);
  const entries = [];
  const declarations = new Map();
  traverse(ast, {
    VariableDeclarator(p) {
      if (t.isIdentifier(p.node.id) && p.node.id.name.endsWith("__d")) declarations.set(p.node.id.name, p.node.init);
    },
  });
  traverse(ast, {
    CallExpression(p) {
      const callee = p.node.callee;
      if (!t.isIdentifier(callee)) return;
      const [keyNode, valueNode] = p.node.arguments;
      if (!t.isStringLiteral(keyNode)) return;
      if (callee.name === "ct") {
        const value = t.isStringLiteral(valueNode) ? valueNode.value : t.isNumericLiteral(valueNode) ? valueNode.value : null;
        if (value === null) return;
        const { label, name } = labelForCall(p);
        entries.push({ key: keyNode.value, kind: kindFor(name, value), label, default: value });
      } else if (callee.name === "useContentList" || callee.name === "useContentListGroup") {
        const decl = t.isIdentifier(valueNode) ? declarations.get(valueNode.name) : null;
        if (!decl) return;
        const base = human(valueNode.name.replace(/__d$/, ""));
        if (callee.name === "useContentList") {
          const entry = listEntry(keyNode.value, decl, base);
          if (entry) entries.push(entry);
        } else {
          const groups = [];
          for (const prop of decl.properties) {
            if (!t.isObjectProperty(prop) || !t.isArrayExpression(prop.value) || !prop.value.elements.length) continue;
            const entry = listEntry(`${keyNode.value}#${C.propKey(prop)}`, prop.value, `${base}: ${human(C.propKey(prop))}`);
            if (entry) groups.push({ name: C.propKey(prop), ...entry });
          }
          if (groups.length) entries.push({ key: keyNode.value, kind: "group", label: base, groups });
        }
      }
    },
    JSXOpeningElement(p) {
      if (C.jsxName(p.node.name) !== "HeadingTag") return;
      const attr = (n) => p.node.attributes.find((a) => t.isJSXAttribute(a) && a.name.name === n);
      const ck = attr("ck");
      const tag = attr("tag");
      if (ck && tag && t.isStringLiteral(ck.value) && t.isStringLiteral(tag.value)) {
        entries.push({ key: ck.value.value, kind: "tag", label: "Heading level (SEO)", default: tag.value.value, text: headingText(p.parentPath) });
      }
    },
  });
  // Source order = order of keys' numbers.
  const num = (k) => Number(String(k).split(":").pop().split("#")[0]) || 0;
  entries.sort((a, b) => num(a.key) - num(b.key));
  return entries;
}

/** Component files a page or component renders, in JSX order (not commented out). */
function renderedComponents(file) {
  if (!fs.existsSync(file)) return [];
  const ast = parse(file);
  const imports = new Map();
  for (const node of ast.program.body) {
    if (t.isImportDeclaration(node) && node.source.value.startsWith("@/components/")) {
      for (const s of node.specifiers) imports.set(s.local.name, node.source.value.replace("@/components/", ""));
    }
    if (t.isImportDeclaration(node) && node.source.value.startsWith("./") && file.startsWith(COMPONENTS)) {
      const dir = path.relative(COMPONENTS, path.dirname(file));
      for (const s of node.specifiers) imports.set(s.local.name, `${dir}/${node.source.value.slice(2).replace(/\.jsx?$/, "")}`);
    }
  }
  const order = [];
  traverse(ast, {
    JSXOpeningElement(p) {
      const name = C.jsxName(p.node.name);
      const id = imports.get(name);
      if (id && !order.includes(id)) order.push(id);
    },
  });
  return order;
}

const componentFiles = new Map();
for (const dir of fs.readdirSync(COMPONENTS)) {
  if (C.SKIP_DIRS.has(dir) || !fs.statSync(path.join(COMPONENTS, dir)).isDirectory()) continue;
  for (const f of fs.readdirSync(path.join(COMPONENTS, dir))) {
    if (f.endsWith(".jsx") && !C.SKIP_FILES.has(`${dir}/${f}`)) componentFiles.set(`${dir}/${f.replace(/\.jsx$/, "")}`, path.join(COMPONENTS, dir, f));
  }
}

const components = {};
for (const [id, file] of componentFiles) {
  const entries = scanComponent(file);
  if (entries.length) components[id] = { label: human(id), entries };
}

// Shared data files (packages & prices, portfolio lists) are site-wide sections.
for (const [source, module] of Object.entries(C.DATA_MODULES)) {
  const init = C.dataModuleLiteral(ROOT, source);
  if (!init) continue;
  let entry = null;
  if (t.isArrayExpression(init)) entry = listEntry(module.key, init, module.label);
  else if (t.isObjectExpression(init)) {
    const groups = [];
    for (const prop of init.properties) {
      if (!t.isObjectProperty(prop) || !t.isArrayExpression(prop.value) || !prop.value.elements.length) continue;
      const g = listEntry(`${module.key}#${C.propKey(prop)}`, prop.value, `${module.label}: ${human(C.propKey(prop))}`);
      if (g) groups.push({ name: C.propKey(prop), ...g });
    }
    if (groups.length) entry = { key: module.key, kind: "group", label: module.label, groups };
  }
  // Only if some component actually reads it through the content helpers.
  const used = [...componentFiles.values()].some((f) => fs.readFileSync(f, "utf8").includes(`"${module.key}"`));
  if (entry && used) components[module.id] = { label: module.label, entries: [entry] };
}

// Tracking codes, read by app/layout.js (not by a component).
components["site/tracking"] = {
  label: "Tracking (Google Tag Manager, Analytics)",
  entries: [
    { key: "site/tracking:gtm", kind: "text", label: "Google Tag Manager ID (GTM-…). Type none to remove it", default: "GTM-5WWV7K22" },
    { key: "site/tracking:ga4", kind: "text", label: "Google Analytics 4 measurement ID (G-…), only if not added through Tag Manager", default: "" },
  ],
};

const isSite = (id) => id.startsWith("shared/") || id.startsWith("lib/") || id.startsWith("site/");
function expand(id, seen = new Set()) {
  if (seen.has(id)) return [];
  seen.add(id);
  const out = [];
  if (components[id] && !isSite(id)) out.push(id);
  const file = componentFiles.get(id);
  if (file) for (const child of renderedComponents(file)) out.push(...expand(child, seen));
  return out;
}

const pages = {};
const site = new Set(["shared/header", "shared/footer", "shared/client-layout", "shared/promo-banner", "shared/cookie-consent", "shared/inquiry-modal", ...Object.values(C.DATA_MODULES).map((m) => m.id), "site/tracking"].filter((id) => components[id]));
(function walkApp(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!/^(api|newsletter|blog|\[)/.test(entry.name)) walkApp(full);
    } else if (entry.name === "page.js") {
      const route = "/" + path.relative(APP, dir).replace(/\\/g, "/");
      const pagePath = route === "/" ? "/" : route.replace(/\/$/, "");
      const ids = [];
      const seen = new Set();
      for (const id of renderedComponents(full)) ids.push(...expand(id, seen));
      if (ids.length) pages[pagePath] = ids;
    }
  }
})(APP);

// Keep only sections that are actually shown somewhere.
const used = new Set([...site, ...Object.values(pages).flat()]);
for (const id of Object.keys(components)) if (!used.has(id)) delete components[id];

const body = { components, pages, site: [...site] };
const version = crypto.createHash("sha1").update(JSON.stringify(body)).digest("hex").slice(0, 12);
fs.writeFileSync(OUT, JSON.stringify({ version, generated: new Date().toISOString(), ...body }));

const count = Object.values(components).reduce((n, c) => n + c.entries.length, 0);
console.log(`content-schema.json: ${Object.keys(components).length} sections, ${count} editable items, ${Object.keys(pages).length} pages (version ${version})`);
