#!/usr/bin/env node
/**
 * Makes the text, links and images of section components editable from
 * WordPress. Run it after adding or changing a component:
 *
 *   npm run content:make-editable            (all components)
 *   npm run content:make-editable -- components/seo-section/hero.jsx
 *
 * It rewrites, in place and keeping the formatting:
 *   <h2>SEO Services</h2>         →  <HeadingTag ck="…" tag="h2">{ct("…", "SEO Services")}</HeadingTag>
 *   alt="Team at work"            →  alt={ct("…", "Team at work")}
 *   const features = [{ title }]  →  const features__d = [...]; + useContentList("…", features__d) in the component
 *
 * The second argument of ct() is the original text, used whenever WordPress
 * has nothing for that key. Running it twice is safe: converted text is left
 * alone and new keys continue the numbering. Afterwards run
 * `npm run content:schema` (done automatically before every build).
 */
const fs = require("fs");
const path = require("path");
const recast = require("recast");
const babelParser = require("@babel/parser");
const traverse = require("@babel/traverse").default;
const t = require("@babel/types");
const C = require("./content-rules.cjs");

const ROOT = path.resolve(__dirname, "../..");
const COMPONENTS = path.join(ROOT, "components");

const parser = {
  parse(source) {
    return babelParser.parse(source, { sourceType: "module", plugins: ["jsx"], tokens: true });
  },
};

function listFiles(args) {
  if (args.length) return args.map((file) => path.resolve(ROOT, file));
  const files = [];
  for (const dir of fs.readdirSync(COMPONENTS)) {
    if (C.SKIP_DIRS.has(dir)) continue;
    const full = path.join(COMPONENTS, dir);
    if (!fs.statSync(full).isDirectory()) continue;
    for (const file of fs.readdirSync(full)) {
      if (file.endsWith(".jsx") && !C.SKIP_FILES.has(`${dir}/${file}`)) files.push(path.join(full, file));
    }
  }
  return files.sort();
}

function processFile(file, report) {
  const raw = fs.readFileSync(file, "utf8");
  const crlf = raw.includes("\r\n");
  const source = raw.replace(/\r\n/g, "\n");
  if (!/^\s*["']use client["']/.test(source)) {
    report.skippedFiles.push(`${path.relative(ROOT, file)} (not a client component)`);
    return;
  }
  const fileId = C.fileIdOf(path.relative(ROOT, file));
  const ast = recast.parse(source, { parser });

  // Continue numbering after keys already in the file.
  let counter = 0;
  for (const match of source.matchAll(new RegExp(`"${fileId.replace(/[/-]/g, (c) => "\\" + c)}:(\\d+)"`, "g"))) {
    counter = Math.max(counter, Number(match[1]));
  }
  const nextKey = () => `${fileId}:${++counter}`;

  const needs = new Map(); // component function node -> { ct, lists: [] }
  const imports = new Set();
  let changed = 0;

  const need = (fn) => {
    if (!needs.has(fn)) needs.set(fn, { ct: false, lists: [] });
    return needs.get(fn);
  };
  const ctCall = (key, value) =>
    t.callExpression(t.identifier("ct"), [t.stringLiteral(key), typeof value === "number" ? t.numericLiteral(value) : t.stringLiteral(value)]);

  // 1. Lists: arrays of content declared at module level or at the top of a component.
  const listInits = new Set();
  traverse(ast, {
    VariableDeclarator(p) {
      const id = p.node.id;
      if (!t.isIdentifier(id) || !p.node.init) return;
      if (C.SKIP_LIST_NAMES.has(id.name) || id.name.endsWith("__d")) return;
      // A list, or a group of lists by category ({ logo: [...], web: [...] }).
      const isGroup = t.isObjectExpression(p.node.init) && C.listGroupSpec(p.node.init);
      if (!isGroup && !(t.isArrayExpression(p.node.init) && C.listSpec(p.node.init))) return;
      const hookName = isGroup ? "useContentListGroup" : "useContentList";
      const decl = p.parentPath;
      const binding = p.scope.getBinding(id.name);
      if (!binding || binding.constantViolations.length) return;

      const isModuleLevel = decl.parentPath.isProgram() || decl.parentPath.isExportNamedDeclaration();
      const ownComponent = C.componentOf(p);
      if (!isModuleLevel && !(ownComponent && decl.parentPath.node === ownComponent.node.body)) return;

      // Every use must be inside a component (that is where the hook goes).
      const users = new Set();
      for (const ref of binding.referencePaths) {
        const comp = C.componentOf(ref);
        if (!comp) {
          report.skippedLists.push(`${fileId}: ${id.name} (used outside a component)`);
          return;
        }
        users.add(comp);
      }
      if (!users.size) return;

      const key = nextKey();
      const defaultsName = `${id.name}__d`;
      // Rename the declaration; uses keep the original name (now the hook result).
      p.node.id = t.identifier(defaultsName);
      listInits.add(p.node.init);
      if (isModuleLevel) {
        for (const comp of users) need(comp.node).lists.push({ name: id.name, key, defaultsName, hookName });
      } else {
        const hook = t.variableDeclaration("const", [
          t.variableDeclarator(
            t.identifier(id.name),
            t.callExpression(t.identifier(hookName), [t.stringLiteral(key), t.identifier(defaultsName)])
          ),
        ]);
        decl.insertAfter(hook);
      }
      imports.add(hookName);
      changed++;
    },
  });

  // 1b. Shared data files (lib/packagesData.js, …): edited once, used everywhere.
  traverse(ast, {
    ImportDeclaration(p) {
      const source = p.node.source.value;
      const module = C.DATA_MODULES[source];
      if (!module) return;
      for (const spec of p.node.specifiers) {
        if (!t.isImportSpecifier(spec) || spec.imported.name !== module.export) continue;
        if (spec.local.name.endsWith("__d")) continue;
        const local = spec.local.name;
        const binding = p.scope.getBinding(local);
        if (!binding) continue;
        const users = new Set();
        let ok = true;
        for (const ref of binding.referencePaths) {
          const comp = C.componentOf(ref);
          if (!comp) ok = false;
          else users.add(comp);
        }
        if (!ok || !users.size) {
          report.skippedLists.push(`${fileId}: ${local} from ${source} (used outside a component)`);
          continue;
        }
        const kind = C.dataModuleKind(ROOT, source);
        if (!kind) continue;
        const hookName = kind === "group" ? "useContentListGroup" : "useContentList";
        spec.local = t.identifier(`${local}__d`);
        for (const comp of users) need(comp.node).lists.push({ name: local, key: module.key, defaultsName: `${local}__d`, hookName });
        imports.add(hookName);
        changed++;
      }
    },
  });

  const insideList = (p) => p.findParent((q) => listInits.has(q.node));

  // 2. Text, attributes, object properties and headings inside components.
  traverse(ast, {
    JSXText(p) {
      const value = C.cleanJSXText(p.node.value);
      if (!value || !C.isContentString(value) || insideList(p) || C.insideIgnoredElement(p)) return;
      const comp = C.componentOf(p);
      if (!comp) {
        report.outside.push(`${fileId}: "${value.slice(0, 40)}"`);
        return;
      }
      p.replaceWith(t.jsxExpressionContainer(ctCall(nextKey(), value)));
      need(comp.node).ct = true;
      changed++;
    },
    StringLiteral(p) {
      if (insideList(p) || C.isCtArgument(p)) return;
      const role = C.stringRole(p);
      if (!role) return;
      if (C.insideIgnoredElement(p)) return;
      const comp = C.componentOf(p);
      if (!comp) {
        const top = p.findParent((q) => q.parentPath && q.parentPath.isProgram());
        const declName = top && top.isVariableDeclaration() ? top.node.declarations[0].id.name : top ? top.type : "?";
        if (!/__d$/.test(declName) && !C.SKIP_LIST_NAMES.has(declName)) {
          report.outside.push(`${fileId}: [${declName}] "${p.node.value.slice(0, 40)}"`);
        }
        return;
      }
      const call = ctCall(nextKey(), p.node.value);
      if (role === "attribute") p.replaceWith(t.jsxExpressionContainer(call));
      else p.replaceWith(call);
      p.skip();
      need(comp.node).ct = true;
      changed++;
    },
    TemplateLiteral(p) {
      if (p.node.expressions.length || insideList(p)) return;
      const value = p.node.quasis.map((q) => q.value.cooked).join("");
      if (!C.templateIsContent(p, value)) return;
      if (C.insideIgnoredElement(p)) return;
      const comp = C.componentOf(p);
      if (!comp) return;
      p.replaceWith(ctCall(nextKey(), value));
      p.skip();
      need(comp.node).ct = true;
      changed++;
    },
    JSXElement(p) {
      const tag = C.headingTag(p.node.openingElement.name);
      if (!tag || insideList(p) || C.insideIgnoredElement(p)) return;
      const comp = C.componentOf(p);
      if (!comp) return;
      const attrs = [
        t.jsxAttribute(t.jsxIdentifier("ck"), t.stringLiteral(nextKey())),
        t.jsxAttribute(t.jsxIdentifier("tag"), t.stringLiteral(tag.tag)),
      ];
      if (tag.animated) attrs.push(t.jsxAttribute(t.jsxIdentifier("animated")));
      p.node.openingElement.name = t.jsxIdentifier("HeadingTag");
      p.node.openingElement.attributes.unshift(...attrs);
      if (p.node.closingElement) p.node.closingElement.name = t.jsxIdentifier("HeadingTag");
      imports.add("HeadingTag");
      changed++;
    },
  });

  if (!changed) return;

  // 3. Hooks at the top of each component that needs them.
  for (const [fn, info] of needs) {
    if (!t.isBlockStatement(fn.body)) fn.body = t.blockStatement([t.returnStatement(fn.body)]);
    const lines = [];
    if (info.ct && !C.declaresCt(fn.body)) {
      lines.push(t.variableDeclaration("const", [t.variableDeclarator(t.identifier("ct"), t.callExpression(t.identifier("useCt"), []))]));
      imports.add("useCt");
    }
    for (const list of info.lists) {
      lines.push(
        t.variableDeclaration("const", [
          t.variableDeclarator(
            t.identifier(list.name),
            t.callExpression(t.identifier(list.hookName), [t.stringLiteral(list.key), t.identifier(list.defaultsName)])
          ),
        ])
      );
    }
    fn.body.body.unshift(...lines);
  }

  // 4. Import the helpers.
  const program = ast.program;
  const existing = program.body.find(
    (node) => t.isImportDeclaration(node) && node.source.value === "@/components/content/content-provider"
  );
  if (existing) {
    for (const name of imports) {
      if (!existing.specifiers.some((s) => s.imported && s.imported.name === name)) {
        existing.specifiers.push(t.importSpecifier(t.identifier(name), t.identifier(name)));
      }
    }
  } else if (imports.size) {
    const decl = t.importDeclaration(
      [...imports].sort().map((name) => t.importSpecifier(t.identifier(name), t.identifier(name))),
      t.stringLiteral("@/components/content/content-provider")
    );
    let index = 0;
    program.body.forEach((node, i) => {
      if (t.isImportDeclaration(node)) index = i + 1;
    });
    program.body.splice(index, 0, decl);
  }

  let output = recast.print(ast, { quote: "double" }).code.replace(/^(\s*["']use client["'];);+/, "$1");
  if (crlf) output = output.replace(/\n/g, "\r\n");
  fs.writeFileSync(file, output);
  report.files++;
  report.changes += changed;
}

const report = { files: 0, changes: 0, skippedFiles: [], skippedLists: [], outside: [] };
for (const file of listFiles(process.argv.slice(2))) {
  try {
    // Converting a list can expose more text to convert, so repeat until stable.
    for (let pass = 0; pass < 4; pass++) {
      const before = report.changes;
      report.outside = report.outside.filter((line) => !line.startsWith(`${C.fileIdOf(path.relative(ROOT, file))}:`));
      processFile(file, report);
      if (report.changes === before) break;
    }
  } catch (error) {
    console.error(`✖ ${path.relative(ROOT, file)}: ${error.message}`);
    process.exitCode = 1;
  }
}
if (process.env.CONTENT_REPORT) fs.writeFileSync(process.env.CONTENT_REPORT, JSON.stringify(report, null, 1));
console.log(`Updated ${report.files} files, ${report.changes} editable items.`);
if (report.skippedFiles.length) console.log(`Skipped files:\n  ${report.skippedFiles.join("\n  ")}`);
if (report.skippedLists.length) console.log(`Lists left in code:\n  ${report.skippedLists.join("\n  ")}`);
if (report.outside.length) console.log(`Text outside components (left in code): ${report.outside.length}\n  ${report.outside.slice(0, 15).join("\n  ")}`);
