# GAP.md — Current code vs documentation blueprint

This repo contains **two stories**:

1. **Current app** (this repository) — a Next.js **JavaScript** App Router site.
2. **Target blueprint** (see `ARCHITECTURE.md`, `AGENTS.md`, Payload-related rules) — a **TypeScript**-oriented stack with Payload CMS, PostgreSQL, Resend, ISR webhooks, etc.

Use this file to avoid confusing “what we want” with “what runs today.”

---

## Snapshot (repo root)

| Area | Current (verified) | Blueprint / docs |
|------|--------------------|------------------|
| Framework | Next.js **16** (see root `package.json`) | Docs often say Next 15 — treat as “same family,” update docs when convenient |
| Language | **JavaScript** — `app/**/*.js`, `components/**/*.jsx` | TypeScript-first examples (`*.ts`, `*.tsx`) |
| CMS | Content largely in **components / code** | **Payload CMS v3** + PostgreSQL |
| Email | **nodemailer** + SMTP env vars (`app/api/send-*.js`) | **Resend** + `RESEND_API_KEY` (`resend-email.mdc`) |
| Analytics | Third-party / GA patterns TBD in code | `lib/analytics.ts`, GA4 env in `ENV.md` |
| Env validation | Ad hoc `process.env` in routes | `lib/schema/env.ts` (Zod) described in `ENV.md` |
| Cursor rules | **`.cursor/rules/`** at repo root (globs include `.js`/`.jsx`) | Previously only under `skyhighdesigns-final/` — **fixed** |

---

## JavaScript vs TypeScript

- **Both are valid for Next.js.** There is no end-user “speed” difference; TS adds compile-time safety and matches most agency hiring signals.
- **Current code:** JS. **Blueprint:** TS. Incremental migration is possible (`allowJs`, rename files over time). See `README.md` / `ARCHITECTURE.md`.

---

## March 2026 audit vs repo (SEO)

The original audit (`AUDIT.md`, `skyhighdesigns_audit.docx`) flagged **`Disallow: /portfolio` and `/packages`** in `robots.txt`.

**Current `public/robots.txt`:** `/portfolio` and `/packages` are **not** disallowed — only legal/thank-you/tag/feed paths. Treat the audit item as **addressed in code**; still verify indexation in Google Search Console.

Other audit items (trust, Clutch, schema, content strategy) remain **marketing/execution** work — see `PLAN.md`.

---

## How to update this file

When the stack changes (e.g. Payload added, Resend replaces SMTP, TS migration):

1. Update the table above.
2. Update `ARCHITECTURE.md` “Current stack” section.
3. Adjust `ENV.md` and root `.env.example`.
