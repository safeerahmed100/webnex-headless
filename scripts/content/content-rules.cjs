/**
 * Shared rules for scripts/content: what counts as editable content in a
 * component, and how to recognise components, lists and headings.
 */
const t = require("@babel/types");

const SKIP_DIRS = new Set(["ui", "content", "wordpress", "legal", "blog"]);
const SKIP_FILES = new Set([
  "shared/seo-schema.jsx",
  "shared/providers.jsx",
  "shared/theme-provider.jsx",
  "shared/theme-toggle.jsx",
  "shared/preloader.jsx",
]);
// Already editable another way (FAQs come from the page's FAQ field).
const SKIP_LIST_NAMES = new Set(["defaultFaqData"]);

// Object keys whose string values are visitor-facing content.
const CONTENT_KEY =
  /^(title|subtitle|subTitle|heading|subheading|subHeading|headline|name|fullName|description|desc|text|label|question|answer|number|price|oldPrice|newPrice|originalPrice|discount|author|role|position|designation|company|quote|review|feedback|testimonial|content|category|tag|tagline|suffix|prefix|buttonText|btnText|button|cta|ctaText|link|href|url|src|image|img|logo|avatar|photo|thumbnail|alt|duration|location|date|period|feature|features|points|bullets|list|items|caption|highlight|badge|stat|metric|platform|service|services|count|percentage|percent|unit|plan|tier|note|summary|detail|details|excerpt|client|clientName|country|city|year|time|step|stepTitle|phase|title\d|text\d|line\d|subtitle\d|deliverables|includes|benefits|tools|tech|technologies|skills|placeholder|message|sub|small|big|main|accent|highlightText|beforeText|afterText)$/;

const URL_KEY = /^(link|href|url)$/;
const IMAGE_KEY = /^(src|image|img|logo|avatar|photo|thumbnail)$/;
const STYLE_ATTRS = new Set([
  "style", "initial", "animate", "exit", "transition", "whileHover", "whileInView", "whileTap",
  "whileFocus", "whileDrag", "variants", "viewport", "sx", "css", "layout", "className", "classNames",
]);
const STYLE_VAR = /(style|variant|transition|animation|anim|motion|theme|colou?r|gradient|config|setting|option|spring|easing|class)e?s?$/i;
const STYLE_PROP_NAMES = new Set(["style", "styles", "transition", "animate", "initial", "exit", "variants", "hover", "whileHover", "css", "className", "colors", "gradient"]);
const CSS_KEYS = new Set([
  "fontSize", "fontFamily", "fontWeight", "color", "background", "backgroundColor", "display", "padding",
  "margin", "marginTop", "marginBottom", "width", "height", "border", "borderRadius", "lineHeight",
  "letterSpacing", "textAlign", "opacity", "zIndex", "top", "left", "right", "bottom", "transform",
  "boxShadow", "gap", "flexDirection", "alignItems", "justifyContent", "overflow", "ease", "duration", "delay",
]);
const FIELD_HINT_KEYS = new Set(["type", "placeholder", "required", "pattern", "autoComplete"]);
const INTRINSIC_ATTRS = {
  "*": new Set(["alt", "placeholder", "title", "aria-label"]),
  a: new Set(["href"]),
  img: new Set(["src"]),
  video: new Set(["src", "poster"]),
  source: new Set(["src"]),
  iframe: new Set(["src"]),
};
const COMPONENT_ATTRS = new Set([
  "alt", "src", "href", "title", "subtitle", "heading", "label", "text", "description", "placeholder",
  "packageName", "packagePrice", "price", "buttonText", "ctaText", "quote", "author", "role", "badge", "tagline",
]);
const IGNORED_ELEMENTS = new Set(["svg", "style", "script", "noscript", "code", "pre"]);
const HTML_TAG = /^(h[1-6]|p|div|span|section|article|header|footer|li|ul|ol|a|button|strong|em|b|i)$/;
const CSS_POSITION = /^(relative|absolute|fixed|sticky|static|inherit|initial)$/;
const STYLE_VALUE = /^(#[0-9a-f]{3,8}|rgba?\(|hsla?\(|linear-gradient|radial-gradient|conic-gradient|var\(--|-?\d+(\.\d+)?(px|rem|em|%|vh|vw|s|ms|deg)$|cubic-bezier)/i;

function fileIdOf(relPath) {
  return relPath.replace(/\\/g, "/").replace(/^components\//, "").replace(/\.jsx?$/, "");
}

/** Babel's JSX whitespace rules: the exact string React renders. */
function cleanJSXText(value) {
  const lines = value.split(/\r\n|\n|\r/);
  let lastNonEmptyLine = 0;
  for (let i = 0; i < lines.length; i++) if (/[^ \t]/.exec(lines[i])) lastNonEmptyLine = i;
  let str = "";
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i].replace(/\t/g, " ");
    if (i !== 0) line = line.replace(/^[ ]+/, "");
    if (i !== lines.length - 1) line = line.replace(/[ ]+$/, "");
    if (line) {
      if (i !== lastNonEmptyLine) line += " ";
      str += line;
    }
  }
  return str;
}

const isContentString = (value) => typeof value === "string" && /[\p{L}\p{N}]/u.test(value);

function jsxName(name) {
  if (t.isJSXIdentifier(name)) return name.name;
  if (t.isJSXMemberExpression(name)) return `${jsxName(name.object)}.${name.property.name}`;
  return "";
}

function insideIgnoredElement(path) {
  return Boolean(
    path.findParent((p) => p.isJSXElement() && IGNORED_ELEMENTS.has(jsxName(p.node.openingElement.name)))
  );
}

/** The module-level React component (function) a node belongs to, or null. */
function componentOf(path) {
  let fn = path.isFunction() ? path : path.getFunctionParent();
  let outer = null;
  while (fn) {
    outer = fn;
    fn = fn.parentPath ? fn.parentPath.getFunctionParent() : null;
  }
  if (!outer) return null;
  const capital = (name) => /^[A-Z]/.test(name || "");
  const atTop = (p) => p && (p.isProgram() || p.isExportNamedDeclaration() || p.isExportDefaultDeclaration());

  if (outer.isFunctionDeclaration()) {
    if (outer.parentPath.isExportDefaultDeclaration()) return outer;
    return atTop(outer.parentPath) && capital(outer.node.id && outer.node.id.name) ? outer : null;
  }
  let holder = outer.parentPath;
  // memo(...), forwardRef(...)
  while (holder && holder.isCallExpression()) holder = holder.parentPath;
  if (holder && holder.isExportDefaultDeclaration()) return outer;
  if (holder && holder.isVariableDeclarator() && t.isIdentifier(holder.node.id) && capital(holder.node.id.name)) {
    const decl = holder.parentPath;
    if (decl && atTop(decl.parentPath)) return outer;
  }
  return null;
}

function isCtArgument(path) {
  const parent = path.parentPath;
  if (parent.isCallExpression() && t.isIdentifier(parent.node.callee) && ["ct", "useContentList"].includes(parent.node.callee.name)) return true;
  if (parent.isJSXAttribute() && ["ck", "tag"].includes(parent.node.name.name)) {
    const el = parent.parentPath.node;
    return t.isJSXOpeningElement(el) && jsxName(el.name) === "HeadingTag";
  }
  return false;
}

function styleContext(path) {
  return Boolean(
    path.findParent((p) => {
      if (p.isJSXAttribute()) return STYLE_ATTRS.has(p.node.name.name);
      if (p.isVariableDeclarator() && t.isIdentifier(p.node.id)) return STYLE_VAR.test(p.node.id.name);
      if (p.isObjectProperty()) {
        const key = propKey(p.node);
        return STYLE_PROP_NAMES.has(key);
      }
      if (p.isCallExpression() && t.isIdentifier(p.node.callee) && /^(cn|clsx|classNames|twMerge|cva)$/.test(p.node.callee.name)) return true;
      return false;
    })
  );
}

function propKey(node) {
  if (!node || node.computed) return null;
  if (t.isIdentifier(node.key)) return node.key.name;
  if (t.isStringLiteral(node.key)) return node.key.value;
  return null;
}

function objectKeys(objectNode) {
  return new Set(objectNode.properties.map(propKey).filter(Boolean));
}

/** Is this key of this object a content field? */
function isContentKey(key, value, objectNode) {
  if (!key || !CONTENT_KEY.test(key)) return false;
  const keys = objectNode ? objectKeys(objectNode) : new Set();
  for (const k of keys) if (CSS_KEYS.has(k)) return false;
  if (key === "name" && [...keys].some((k) => FIELD_HINT_KEYS.has(k))) return false;
  if (typeof value === "string") {
    if (STYLE_VALUE.test(value.trim())) return false;
    if (key === "position" && CSS_POSITION.test(value)) return false;
    if (key === "tag" && HTML_TAG.test(value)) return false;
  }
  return true;
}

/** How a string literal is used: "attribute" (bare JSX attribute value), "expr", or null. */
function stringRole(path) {
  const value = path.node.value;
  if (!isContentString(value)) return null;
  const parent = path.parentPath;

  if (parent.isJSXAttribute()) return attributeIsContent(parent) ? "attribute" : null;

  if (parent.isJSXExpressionContainer()) {
    const gp = parent.parentPath;
    if (gp.isJSXElement() || gp.isJSXFragment()) return "expr";
    if (gp.isJSXAttribute()) return attributeIsContent(gp) ? "expr" : null;
    return null;
  }

  if (parent.isConditionalExpression() || parent.isLogicalExpression()) {
    if (parent.isConditionalExpression() && parent.node.test === path.node) return null;
    let up = parent;
    while (up.parentPath && (up.parentPath.isConditionalExpression() || up.parentPath.isLogicalExpression())) up = up.parentPath;
    const container = up.parentPath;
    if (container && container.isJSXExpressionContainer()) {
      const holder = container.parentPath;
      if (holder.isJSXElement() || holder.isJSXFragment()) return "expr";
      if (holder.isJSXAttribute() && attributeIsContent(holder)) return "expr";
    }
    return null;
  }

  if (parent.isObjectProperty() && parent.node.value === path.node) {
    if (styleContext(path)) return null;
    return isContentKey(propKey(parent.node), value, parent.parentPath.node) ? "expr" : null;
  }

  if (parent.isArrayExpression()) {
    if (styleContext(path)) return null;
    const holder = parent.parentPath;
    if (holder.isObjectProperty() && holder.node.value === parent.node) {
      return isContentKey(propKey(holder.node), undefined, holder.parentPath.node) ? "expr" : null;
    }
    if (holder.isMemberExpression() && holder.node.object === parent.node) {
      const prop = holder.node.property && holder.node.property.name;
      return ["map", "forEach"].includes(prop) && parent.node.elements.every((e) => t.isStringLiteral(e)) ? "expr" : null;
    }
    return null;
  }
  return null;
}

function attributeIsContent(attrPath) {
  const name = attrPath.node.name.name;
  if (typeof name !== "string") return false;
  const element = attrPath.parentPath.node;
  const tag = jsxName(element.name);
  if (!tag) return false;
  if (/^[a-z]/.test(tag) && !tag.includes(".")) {
    return INTRINSIC_ATTRS["*"].has(name) || Boolean(INTRINSIC_ATTRS[tag] && INTRINSIC_ATTRS[tag].has(name));
  }
  if (tag.startsWith("motion.")) {
    const base = tag.slice(7);
    return INTRINSIC_ATTRS["*"].has(name) || Boolean(INTRINSIC_ATTRS[base] && INTRINSIC_ATTRS[base].has(name));
  }
  return COMPONENT_ATTRS.has(name);
}

function templateIsContent(path, value) {
  if (!isContentString(value) || STYLE_VALUE.test(value.trim())) return false;
  const parent = path.parentPath;
  if (parent.isTaggedTemplateExpression()) return false;
  if (parent.isJSXExpressionContainer()) {
    const gp = parent.parentPath;
    if (gp.isJSXElement()) {
      const tag = jsxName(gp.node.openingElement.name);
      return !IGNORED_ELEMENTS.has(tag);
    }
    if (gp.isJSXAttribute()) return attributeIsContent(gp);
    return false;
  }
  if (parent.isObjectProperty() && parent.node.value === path.node) {
    if (styleContext(path)) return false;
    return isContentKey(propKey(parent.node), value, parent.parentPath.node);
  }
  return false;
}

function headingTag(nameNode) {
  const name = jsxName(nameNode);
  let m = /^h([1-6])$/.exec(name);
  if (m) return { tag: name, animated: false };
  m = /^motion\.(h[1-6])$/.exec(name);
  if (m) return { tag: m[1], animated: true };
  return null;
}

function declaresCt(body) {
  return body.body.some(
    (stmt) =>
      t.isVariableDeclaration(stmt) &&
      stmt.declarations.some((d) => t.isIdentifier(d.id, { name: "ct" }))
  );
}

/** Literal value of a node if it is plain content data, else undefined. */
function literalValue(node) {
  if (t.isStringLiteral(node)) return node.value;
  if (t.isNumericLiteral(node)) return node.value;
  if (t.isTemplateLiteral(node) && !node.expressions.length) return node.quasis.map((q) => q.value.cooked).join("");
  if (t.isArrayExpression(node) && node.elements.length && node.elements.every((e) => t.isStringLiteral(e))) {
    return node.elements.map((e) => e.value);
  }
  return undefined;
}

/**
 * If an array literal is a list of content (objects with content fields, or
 * plain strings), describe it: { kind, fields: [{ name, kind, defaults }] }.
 */
function listSpec(arrayNode) {
  const elements = arrayNode.elements;
  if (!elements.length || elements.some((e) => !e)) return null;
  if (elements.every((e) => t.isStringLiteral(e))) {
    if (elements.length < 2 || !elements.some((e) => isContentString(e.value))) return null;
    if (elements.some((e) => STYLE_VALUE.test(e.value.trim()))) return null;
    return { kind: "strings", items: elements.map((e) => e.value) };
  }
  if (!elements.every((e) => t.isObjectExpression(e))) return null;
  const fields = new Map();
  let hasText = false;
  for (const item of elements) {
    const keys = objectKeys(item);
    for (const k of keys) if (CSS_KEYS.has(k) && !CONTENT_KEY.test(k)) return null;
    for (const prop of item.properties) {
      if (!t.isObjectProperty(prop)) continue;
      const key = propKey(prop);
      const value = literalValue(prop.value);
      if (value === undefined || !isContentKey(key, typeof value === "string" ? value : undefined, item)) continue;
      if (typeof value === "string" && !isContentString(value)) continue;
      if (typeof value === "string" || Array.isArray(value)) hasText = true;
      if (!fields.has(key)) fields.set(key, typeof value === "number" ? "number" : Array.isArray(value) ? "lines" : "text");
    }
  }
  if (!hasText || !fields.size) return null;
  return { kind: "objects", fields: [...fields].map(([name, kind]) => ({ name, kind })) };
}

/** { category: [list], ... } where every value is a content list. */
function listGroupSpec(objectNode) {
  if (!objectNode.properties.length) return null;
  const groups = [];
  for (const prop of objectNode.properties) {
    if (!t.isObjectProperty(prop)) return null;
    if (!t.isArrayExpression(prop.value)) continue; // computed lists stay as they are
    const key = propKey(prop);
    if (!key) return null;
    const spec = prop.value.elements.length ? listSpec(prop.value) : { kind: "objects", fields: [] };
    if (!spec) return null;
    groups.push({ key, spec });
  }
  return groups.some((g) => g.spec.fields && g.spec.fields.length) || groups.some((g) => g.spec.kind === "strings") ? groups : null;
}

// Shared data files: their lists are edited once on the "Site-wide content" page.
const DATA_MODULES = {
  "@/lib/packagesData": { export: "packagesData", key: "lib/packagesData:1", id: "lib/packagesData", label: "Packages & prices" },
  "@/lib/websitePortfolioData": { export: "websitePortfolioData", key: "lib/websitePortfolioData:1", id: "lib/websitePortfolioData", label: "Portfolio: websites" },
  "@/lib/appPortfolioData": { export: "appPortfolioData", key: "lib/appPortfolioData:1", id: "lib/appPortfolioData", label: "Portfolio: apps" },
};

/** The exported literal of a shared data file (for the schema), or null. */
function dataModuleLiteral(root, source) {
  const fs = require("fs");
  const path = require("path");
  const parser = require("@babel/parser");
  const module = DATA_MODULES[source];
  const file = path.join(root, source.replace("@/", "") + ".js");
  if (!module || !fs.existsSync(file)) return null;
  const ast = parser.parse(fs.readFileSync(file, "utf8"), { sourceType: "module" });
  for (const node of ast.program.body) {
    const decl = t.isExportNamedDeclaration(node) ? node.declaration : node;
    if (!t.isVariableDeclaration(decl)) continue;
    for (const d of decl.declarations) {
      if (t.isIdentifier(d.id, { name: module.export })) return d.init;
    }
  }
  return null;
}

function dataModuleKind(root, source) {
  const init = dataModuleLiteral(root, source);
  if (!init) return null;
  if (t.isArrayExpression(init)) return listSpec(init) ? "list" : null;
  if (t.isObjectExpression(init)) return listGroupSpec(init) ? "group" : null;
  return null;
}

module.exports = {
  DATA_MODULES,
  dataModuleLiteral,
  dataModuleKind,
  listGroupSpec,
  SKIP_DIRS,
  SKIP_FILES,
  SKIP_LIST_NAMES,
  URL_KEY,
  IMAGE_KEY,
  fileIdOf,
  cleanJSXText,
  isContentString,
  jsxName,
  insideIgnoredElement,
  componentOf,
  isCtArgument,
  stringRole,
  templateIsContent,
  headingTag,
  declaresCt,
  listSpec,
  literalValue,
  propKey,
  isContentKey,
};
