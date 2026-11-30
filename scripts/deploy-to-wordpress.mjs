#!/usr/bin/env node
/**
 * Publishes the built site (out/) through the WordPress plugin "Webnex
 * Headless" instead of FTP. Only files that changed since the last publish
 * are sent; files removed from the build are removed from the server.
 *
 *   WORDPRESS_URL=https://crm.example.com WEBNEX_DEPLOY_KEY=... \
 *     node scripts/deploy-to-wordpress.mjs out
 *
 * Optional: DEPLOY_PART_MB (default 20) — size of each upload request; lower
 * it if the server rejects large requests. DEPLOY_REASON — shown in WordPress.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import os from "node:os";
import { execFileSync } from "node:child_process";

const WP = (process.env.WORDPRESS_URL || "").trim().replace(/\/+$/, "");
const KEY = (process.env.WEBNEX_DEPLOY_KEY || "").trim();
const OUT = path.resolve(process.argv[2] || "out");
const PART_BYTES = Math.max(1, Number(process.env.DEPLOY_PART_MB || 20)) * 1024 * 1024;
const REASON = (process.env.DEPLOY_REASON || "").slice(0, 200);

const BLOCKED = /(^|\/)(\.htaccess|\.htpasswd|\.user\.ini|php\.ini|web\.config)$|\.(php\d?|phtml|phar|pht|cgi|pl|py|sh|asp|aspx|jsp)$/i;

function fail(message) {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
}

if (!WP) fail("WORDPRESS_URL is not set (GitHub → Settings → Secrets and variables → Actions → Variables).");
if (!KEY) fail("WEBNEX_DEPLOY_KEY is not set (copy it from WordPress → Settings → Webnex Headless).");
if (!fs.existsSync(path.join(OUT, "index.html"))) fail(`${OUT}/index.html not found — run the build first.`);

const api = (route) => `${WP}/wp-json/webnex/v1/deploy/${route}`;

async function call(route, { method = "POST", json, body, query = "" } = {}, attempts = 3) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const res = await fetch(api(route) + query, {
        method,
        headers: {
          "X-Webnex-Deploy-Key": KEY,
          "User-Agent": "WebnexDesigns-Deploy/1.0",
          ...(json ? { "Content-Type": "application/json" } : {}),
          ...(body ? { "Content-Type": "application/octet-stream" } : {}),
        },
        body: json ? JSON.stringify(json) : body,
      });
      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text.replace(/^﻿/, ""));
      } catch {
        throw new Error(
          `HTTP ${res.status}: WordPress did not answer with JSON (${text.slice(0, 160).replace(/\s+/g, " ")}…). ` +
            "Is the plugin active and /wp-json/ reachable?"
        );
      }
      if (!res.ok) {
        const err = new Error(`HTTP ${res.status}: ${data.message || JSON.stringify(data).slice(0, 300)}`);
        err.fatal = res.status === 401 || res.status === 409;
        throw err;
      }
      return data;
    } catch (error) {
      lastError = error;
      if (error.fatal || attempt === attempts) break;
      await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
  }
  fail(`${route}: ${lastError.message}`);
}

function walk(dir, base = dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, base, out);
    else if (entry.isFile()) out.push(path.relative(base, full).split(path.sep).join("/"));
  }
  return out;
}

const md5 = (file) => crypto.createHash("md5").update(fs.readFileSync(file)).digest("hex");

const started = Date.now();
console.log(`Publishing ${OUT} through ${WP}`);

// 1. What the build contains.
const manifest = {};
const skipped = [];
for (const rel of walk(OUT)) {
  if (BLOCKED.test(rel)) {
    skipped.push(rel);
    continue;
  }
  manifest[rel] = md5(path.join(OUT, rel));
}
if (skipped.length) console.log(`Not published (server/code files): ${skipped.join(", ")}`);
console.log(`Build: ${Object.keys(manifest).length} files`);

// 2. What the server has.
const server = await call("manifest", { method: "GET" });
const serverFiles = server.files || {};
const changed = Object.keys(manifest).filter((rel) => serverFiles[rel] !== manifest[rel]);
const removed = server.tracked
  ? Object.keys(serverFiles).filter((rel) => !(rel in manifest))
  : [];
console.log(
  `Server: ${Object.keys(serverFiles).length} files${server.tracked ? "" : " (first publish: nothing will be deleted)"}`
);
console.log(`To upload: ${changed.length} · to remove: ${removed.length}`);

// 3. Zip the changed files.
const id = `d${Date.now().toString(36)}${crypto.randomBytes(4).toString("hex")}`;
let zipBuffer = Buffer.alloc(0);
if (changed.length) {
  const zipPath = path.join(os.tmpdir(), `${id}.zip`);
  execFileSync("zip", ["-q", "-X", "-@", zipPath], {
    cwd: OUT,
    input: changed.join("\n") + "\n",
    maxBuffer: 1024 * 1024 * 64,
  });
  zipBuffer = fs.readFileSync(zipPath);
  fs.unlinkSync(zipPath);
}
const parts = Math.ceil(zipBuffer.length / PART_BYTES);
const sha256 = crypto.createHash("sha256").update(zipBuffer).digest("hex");
console.log(`Upload size: ${(zipBuffer.length / 1048576).toFixed(1)} MB in ${parts} part(s)`);

// 4. Upload.
await call("start", { json: { id, parts, sha256: parts ? sha256 : "", reason: REASON } });
for (let n = 0; n < parts; n++) {
  const slice = zipBuffer.subarray(n * PART_BYTES, (n + 1) * PART_BYTES);
  await call("part", { body: slice, query: `?id=${id}&n=${n}` });
  console.log(`  part ${n + 1}/${parts} sent`);
}

// 5. Unpack on the server (in steps, so no request runs too long).
let result = await call("finish", { json: { id, manifest, delete: removed } });
for (let i = 0; !result.done && i < 500; i++) {
  console.log(`  unpacking… ${result.progress || ""}`);
  result = await call("finish", { json: { id } });
}
if (!result.done) fail("The server did not finish unpacking.");
if (result.rejected?.length) console.log(`Blocked for safety: ${result.rejected.join(", ")}`);
console.log(`\n✔ Published: ${result.summary} (${Math.round((Date.now() - started) / 1000)}s total)`);
