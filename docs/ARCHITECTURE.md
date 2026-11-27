# ARCHITECTURE.md — webnexdesigns.com

> **Living document.** Update every time a new service, middleware, or integration is added.
> See **"How to Update This File"** at the bottom before touching anything.

---

## Current codebase vs target blueprint

|         | **Production (this repo today)**                                                 | **Target (documentation below)**          |
| ------- | -------------------------------------------------------------------------------- | ----------------------------------------- |
| Runtime | Next.js **16** App Router, **JavaScript** (`app/**/*.js`, `components/**/*.jsx`) | Next.js 15+ App Router, **TypeScript**    |
| Content | Mostly React components and static structure                                     | **Payload CMS v3** + PostgreSQL           |
| Email   | **nodemailer** + SMTP env vars under `app/api/send-*.js`                         | **Resend** + validated env (see `ENV.md`) |
| Types   | None enforced repo-wide                                                          | `tsc`, Payload generated types, Zod env   |

The diagrams and **Current Stack** table below describe the **target** architecture once the CMS migration is complete. For day-to-day reality checks, see [`GAP.md`](GAP.md).

**JavaScript vs TypeScript:** Next.js supports both; there is no visitor-facing performance difference. TypeScript is the usual choice for new work and matches this document’s examples; incremental migration is possible.

---

## System Overview

```
                         webnexdesigns.com
                                │
               ┌────────────────▼────────────────┐
               │          Vercel Edge             │
               │    Next.js 16 · App Router       │
               │    Middleware · Image CDN         │
               └──────┬─────────────────┬─────────┘
                      │                 │
         ┌────────────▼──────┐  ┌───────▼──────────────────┐
         │  Payload CMS v3   │  │   External Services       │
         │  (embedded in     │  │                           │
         │   Next.js app)    │  │  GA4         (analytics)  │
         │                   │  │  Resend      (email)      │
         │  Admin: /admin    │  │  GSC         (search)     │
         │  API:  /api/[..   │  │  PageSpeed   (auditing)   │
         │        payload]   │  │                           │
         └────────┬──────────┘  └───────────────────────────┘
                  │
         ┌────────▼──────────┐
         │   PostgreSQL 15+  │
         │   (VPS / local)   │
         │                   │
         │  All collections  │
         │  Media metadata   │
         │  Users / sessions │
         └───────────────────┘
```

---

## Current Stack

> Add a row here **before** installing a new dependency. This prevents invisible sprawl.

| Layer      | Technology         | Version | Purpose                                        | Config / Env Key                       |
| ---------- | ------------------ | ------- | ---------------------------------------------- | -------------------------------------- |
| Hosting    | Vercel             | —       | Deployment, CDN, Edge Network                  | `vercel.json`                          |
| Framework  | Next.js            | 15.x    | App Router, SSR, ISR, image optimisation       | `next.config.ts`                       |
| Language   | TypeScript         | 5.x     | Strict typing across the full codebase         | `tsconfig.json`                        |
| Styling    | Tailwind CSS       | v4      | Utility CSS, brand design tokens               | `tailwind.config.ts`                   |
| CMS        | Payload CMS        | v3.x    | Headless CMS — embedded in Next.js, code-first | `payload.config.ts` / `PAYLOAD_SECRET` |
| Database   | PostgreSQL         | 15+     | Primary persistent store for CMS + app data    | `DATABASE_URI`                         |
| Analytics  | Google Analytics 4 | —       | Traffic, conversions, custom events            | `NEXT_PUBLIC_GA_MEASUREMENT_ID`        |
| Email      | Resend             | latest  | Transactional email — contact form             | `RESEND_API_KEY`                       |
| Validation | Zod                | 3.x     | Form input, API schemas, env var validation    | —                                      |
| Sitemap    | next-sitemap       | latest  | Auto-generates sitemap.xml at build            | `next-sitemap.config.js`               |
| Icons      | Lucide React       | latest  | Tree-shakeable icon set                        | —                                      |

---

## Request Lifecycle

```
Browser Request
      │
      ▼
Vercel Edge CDN (cache check)
      │
      ├── Cache HIT ──────────────────────────────▶ Cached HTML response
      │
      └── Cache MISS
            │
            ▼
      next.js middleware (middleware.ts)
      │  · Security headers (CSP, HSTS, X-Frame-Options)
      │  · Redirect rules   (legacy URLs → canonical slugs)
      │  · Admin protection (/admin → check auth cookie)
            │
            ▼
      App Router — route matched
            │
            ├── Static page (SSG)
            │   e.g. /about, /contact
            │   Pre-rendered at build time
            │   Revalidated on Payload webhook
            │
            ├── Dynamic page (ISR)
            │   e.g. /portfolio/[slug], /blog/[slug], /services/[slug]
            │   First request: render + cache
            │   Revalidated: on-demand via /api/revalidate OR after revalidate seconds
            │
            ├── Payload Admin
            │   e.g. /admin/**
            │   Served by Payload's embedded Next.js handler
            │   Protected by Payload auth (email/password + sessions in PostgreSQL)
            │
            └── API Route
                e.g. /api/[...payload] → Payload REST/GraphQL
                e.g. /api/contact      → Resend email
                e.g. /api/healthz      → Service health check
                e.g. /api/revalidate   → ISR on-demand revalidation
```

---

## Payload CMS Architecture

```
payload.config.ts
      │
      ├── Collections (lib/payload/collections/)
      │     ├── Posts.ts          → /api/posts
      │     ├── Portfolio.ts      → /api/portfolio
      │     ├── Services.ts       → /api/services
      │     ├── Testimonials.ts   → /api/testimonials
      │     ├── TeamMembers.ts    → /api/team-members
      │     └── Media.ts          → /api/media
      │
      ├── Globals (lib/payload/globals/)
      │     └── SiteSettings.ts   → /api/globals/site-settings
      │
      ├── Database adapter
      │     └── @payloadcms/db-postgres → PostgreSQL via DATABASE_URI
      │
      └── Admin panel
            └── Embedded at /admin (Disallowed in robots.txt)

─────────────────────────────────────────────────────────────
Content Update Flow:

  Editor saves in /admin
        │
        ▼
  PostgreSQL (data persisted)
        │
        ▼
  Payload fires afterChange hook
        │
        ▼
  POST /api/revalidate?secret=XXX
        │
        ▼
  Next.js revalidateTag('posts') / revalidateTag('portfolio') etc.
        │
        ▼
  Pages regenerated on next request (ISR)
─────────────────────────────────────────────────────────────

Data Fetching in Next.js Pages:

  page.tsx (Server Component)
        │
        ▼
  lib/payload/queries.ts         ← all queries centralised here
        │
        ▼
  getPayload({ config })         ← direct DB access, no HTTP overhead
        │                           (Payload v3: runs in the same process)
        ▼
  PostgreSQL
```

### Collection Map

| Collection                  | Slug                | Page(s) it powers                     |
| --------------------------- | ------------------- | ------------------------------------- |
| `posts`                     | `/blog/[slug]`      | `/blog`, `/blog/[slug]`               |
| `portfolio`                 | `/portfolio/[slug]` | `/portfolio`, `/portfolio/[slug]`     |
| `services`                  | `/services/[slug]`  | `/services`, `/services/[slug]`       |
| `testimonials`              | —                   | Homepage, service pages               |
| `team-members`              | —                   | `/about`                              |
| `media`                     | —                   | Media library (all collections)       |
| **Global:** `site-settings` | —                   | All pages (nav, footer, SEO defaults) |

---

## SEO Architecture

```
Every Page
      │
      ├── generateMetadata()
      │     ├── Static pages: exported const metadata
      │     └── Dynamic pages: fetches from Payload via lib/payload/queries.ts
      │
      ├── <JsonLd> component (components/seo/JsonLd.tsx)
      │     ├── LocalBusiness    → homepage, contact
      │     ├── Service          → /services/[slug]
      │     ├── Article          → /blog/[slug]
      │     ├── CreativeWork     → /portfolio/[slug]
      │     ├── BreadcrumbList   → all deep pages
      │     └── FAQPage          → service pages (where FAQ block exists)
      │
      ├── next-sitemap (build-time)
      │     └── Fetches all slugs from Payload at build
      │         Outputs: /sitemap.xml
      │
      └── public/robots.txt (static)
            /admin    ← blocked
            /api      ← blocked
            /portfolio ← ALLOWED (was wrongly blocked — never add back)
            /packages  ← ALLOWED (was wrongly blocked — never add back)
```

---

## Contact Form Flow

```
/contact page (Client Component — handles form state)
      │
      POST /api/contact
      │
      ▼
app/api/contact/route.ts
      ├── Validate body with Zod (lib/schema/contact.ts)
      ├── Rate limit check (future: Upstash Redis)
      │
      ▼
Resend API → email delivered to CONTACT_FORM_TO_EMAIL
      │
      └── Response: { success: true }
          Client redirects to /thankyou
```

---

## Health Check

`GET /api/healthz` → always returns JSON, never throws:

```json
{
  "status": "ok",
  "timestamp": "2026-03-18T12:00:00.000Z",
  "services": {
    "database": "ok",
    "payload": "ok",
    "resend": "ok"
  }
}
```

> When you add a new service, add it to this response. This is your first debugging stop in production.

---

## Planned / Future Middleware

> Move rows to **Current Stack** when implemented. Add env vars to `lib/schema/env.ts`.

| Service              | Purpose                                | Priority | Notes                                     |
| -------------------- | -------------------------------------- | -------- | ----------------------------------------- |
| Upstash Redis        | Rate limiting on `/api/contact`        | High     | Vercel-native, free tier sufficient       |
| Google Tag Manager   | Marketing tag orchestration            | Medium   | Add if GA4 + other pixels needed together |
| Sentry               | Error monitoring + performance tracing | Medium   | `@sentry/nextjs` — wrap in next.config.ts |
| Microsoft Clarity    | Free heatmaps + session recording      | Medium   | No GDPR issues if configured correctly    |
| Plausible            | Privacy-first analytics (EU visitors)  | Low      | Complement or replace GA4                 |
| Cloudflare Turnstile | Bot protection on contact form         | Low      | Better UX than reCAPTCHA, free            |

---

## Key Decisions Log

> Record significant choices here so future agents don't re-litigate them.

| Date     | Decision                                               | Reasoning                                                                                                                      |
| -------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| Mar 2026 | App Router over Pages Router                           | Next.js App Router default; RSC support; Payload v3 requires it                                                                |
| Mar 2026 | Payload CMS v3 over Sanity/Contentful                  | Code-first TypeScript schemas; self-hosted (no SaaS cost); embeds in Next.js natively; PostgreSQL-native; auto-generated types |
| Mar 2026 | PostgreSQL over SQLite                                 | Payload v3 recommends PG for production; better for VPS/Vercel Postgres                                                        |
| Mar 2026 | Resend over SendGrid/Mailgun                           | Better DX; React Email templates; 3k/month free tier                                                                           |
| Mar 2026 | Remove /portfolio + /packages from robots.txt Disallow | Both were wrongly blocked, costing organic visibility on the two highest-value pages                                           |

---

## How to Update This File

### Adding a new middleware or service

**Step 1 — Current Stack table**
Add a row: Layer · Technology · Version · Purpose · Config/Env Key.

**Step 2 — System Overview diagram**
Add the service under External Services or as a new branch if it's in the request path.

**Step 3 — Request Lifecycle or dedicated section**
If it touches requests (auth, rate limiting, redirects) → update the lifecycle diagram.
If it's a background service → add its own section like "Contact Form Flow".

**Step 4 — Move from Planned to Current**
Delete its row from the Planned table.

**Step 5 — Update AGENTS.md**
Add the new env vars to the Environment Variables section.

**Step 6 — Create `.cursor/rules/[service].mdc`**
Describe how to use the service correctly in this project (patterns, anti-patterns, examples).

**Step 7 — Update `/api/healthz/route.ts`**
Add a check for the new service so it appears in the health response.
