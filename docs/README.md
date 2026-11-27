# webnexdesigns.com — project documentation

Web presence for Webnex Designs — a results-first web design and digital marketing agency.

> **Important:** This folder describes both the **live codebase** (JavaScript Next.js app in the repo root) and a **target blueprint** (Payload CMS, TypeScript, Resend, etc.). Read [`GAP.md`](GAP.md) first so you know which applies.

**Current production stack (approximate):** Next.js 16 · React 19 · Tailwind CSS v4 · JavaScript App Router · nodemailer/SMTP for transactional mail · Vercel (typical).

**Target blueprint (docs / rules):** Payload CMS v3 · PostgreSQL · TypeScript · Resend · ISR revalidation — see `ARCHITECTURE.md`.

---

## Documentation map

| File                                             | Audience               | Contents                                                 |
| ------------------------------------------------ | ---------------------- | -------------------------------------------------------- |
| [`GAP.md`](GAP.md)                               | Developers / agents    | **Current code vs blueprint** — read first               |
| [`README.md`](README.md)                         | Everyone               | This index + quick start                                 |
| [`ARCHITECTURE.md`](ARCHITECTURE.md)             | Developers / agents    | System design, stack, lifecycle (updated for dual track) |
| [`AGENTS.md`](AGENTS.md)                         | AI agents / developers | Workflows and definition of done                         |
| [`SKILLS.md`](SKILLS.md)                         | Design / frontend      | Brand tokens, Tailwind, component patterns               |
| [`PLAN.md`](PLAN.md)                             | Owner / developers     | Phased roadmap from March 2026 audit                     |
| [`ENV.md`](ENV.md)                               | Developers             | Environment variables (current SMTP + future)            |
| [`CONTENT.md`](CONTENT.md)                       | Editors                | Payload CMS usage _(when CMS exists)_                    |
| [`CURSOR_RULES_GUIDE.md`](CURSOR_RULES_GUIDE.md) | Developers             | Cursor `.mdc` rules — sources and tips                   |
| [`AUDIT.md`](AUDIT.md)                           | Stakeholders           | Links to original Word audit + extract                   |

### Cursor rules (repo root `.cursor/rules/`)

Rules live at **`../.cursor/rules/`** (workspace root), not inside `docs/`. They apply to `app/**` and `components/**` including **`.js` and `.jsx`**.

| File                        | When it applies                                     |
| --------------------------- | --------------------------------------------------- |
| `nextjs.mdc`                | `app/**`, `components/**`                           |
| `design-system.mdc`         | UI, pages, `app/globals.css`                        |
| `typescript.mdc`            | `*.ts`, `*.tsx`                                     |
| `seo.mdc`                   | Pages, `public/robots.txt`, sitemap config          |
| `payload-cms.mdc`           | After Payload is added                              |
| `analytics-performance.mdc` | Root layout, analytics, perf                        |
| `accessibility.mdc`         | Components and pages                                |
| `copy-messaging.mdc`        | Visible copy                                        |
| `resend-email.mdc`          | Email/API routes (Resend target; today may be SMTP) |

---

## Quick start — local development (current repo)

```bash
git clone <your-repo-url>
cd skyhighdesignOfficial

npm install

cp .env.example .env.local
# Edit .env.local — see ENV.md

npm run dev
# http://localhost:3000
```

When the project migrates to Payload + PostgreSQL, the extra steps in `ARCHITECTURE.md` (migrations, `/admin`, `generate:types`) will apply.

---

## Common commands

```bash
npm run dev       # Dev server
npm run build     # Production build
npm run start     # Production server
npm run lint      # ESLint
```

TypeScript (`npx tsc --noEmit`) and Payload commands apply **after** those tools exist in `package.json`.

---

## Deployment

Configure environment variables in your host (e.g. Vercel). See `ENV.md`. Do not commit `.env` or `.env.local`.

---

## Getting help

| Topic                          | Doc                     |
| ------------------------------ | ----------------------- |
| What is implemented vs planned | `GAP.md`                |
| System design                  | `ARCHITECTURE.md`       |
| Task checklists                | `AGENTS.md`             |
| Design / UI                    | `SKILLS.md`             |
| Env vars                       | `ENV.md`                |
| CMS (future)                   | `CONTENT.md`            |
| Cursor rules                   | `CURSOR_RULES_GUIDE.md` |
