# PLAN.md — webnexdesigns.com Revamp

> Consolidated project roadmap. Derived from: March 2026 audit findings, ARCHITECTURE.md,
> AGENTS.md workflows, and competitive analysis.
>
> Priority order: **Trust → SEO → Positioning → Performance → Capability Expansion**
>
> **Repo note:** [`GAP.md`](GAP.md) explains current JavaScript stack vs Payload/TS blueprint. **`robots.txt`:** `/portfolio` and `/packages` are **allowed** in the live `public/robots.txt` (audit issue treated as fixed in code — confirm in Google Search Console).

---

## Current State Snapshot (March 2026 Audit)

| Category                | Score  | Critical Issue                                               |
| ----------------------- | ------ | ------------------------------------------------------------ |
| Social Proof & Trust    | **D**  | 8 Trustpilot reviews, zero Clutch reviews                    |
| SEO & Search            | **D+** | Portfolio blocked in robots.txt (FIXED), no content strategy |
| Brand Positioning       | **C-** | Generic messaging, "affordable" language, no niche           |
| Portfolio Credibility   | **C**  | No case studies, no named clients, no metrics                |
| Technical / Performance | **?**  | Core Web Vitals require live tool access to assess           |
| Content Strategy        | **D**  | Zero blog presence, nothing ranking                          |
| Conversion Architecture | **?**  | No schema in SERPs, no rich results                          |

---

## Phase 0 — Critical Fixes (Week 1–2)

These are blocking issues. Start here before anything else.

### 0.1 robots.txt — DONE (patterns in `.cursor/rules/seo.mdc`)

- [x] `/portfolio` removed from Disallow ← was costing all organic portfolio visibility
- [x] `/packages` removed from Disallow
- [ ] Submit updated sitemap in Google Search Console _(defer until production deploy + GSC access — manual)_
- [ ] Verify indexation in GSC Coverage report within 2 weeks _(after sitemap submit)_

### 0.2 Schema Markup — Start Immediately

Every public page needs JSON-LD. Patterns and a reusable `<JsonLd />` live in [`.cursor/rules/seo.mdc`](../.cursor/rules/seo.mdc).

**Baseline today:** [`app/layout.js`](../app/layout.js) injects one `@graph` entry: **`Website`** only. PLAN targets below add **LocalBusiness**, **Organization**, **Service**, **FAQPage**, etc. — still to implement or expand.

**Suggested order (code work):**

1. **Shared helper** — Add `components/seo/JsonLd.jsx` (or equivalent) as in `seo.mdc` so pages don’t duplicate `<script type="application/ld+json">` boilerplate.
2. **Homepage (`app/page.js`)** — Add JSON-LD: **`Organization`** + **`LocalBusiness`** (NAP, `url`, `logo` if available). Add **`AggregateRating`** only when you have real Trustpilot/stars data to cite; omit or use `Review` snippets later if not.
3. **Contact (`app/contact-us/page.js` or layout segment)** — **`LocalBusiness`** (or refine sameAs) with **address**, **telephone**, **openingHours** matching what’s on the page.
4. **Each service route (`app/services/*/page.js`)** — **`Service`** (name, description, provider → Organization) + **`FAQPage`** if that page exposes FAQ content matching visible Q&A.
5. **Portfolio** — **`CreativeWork`** per project page when you have detail URLs; collection page can use `ItemList` if needed.
6. **Blog** — **`Article`** when blog routes exist (`datePublished`, `dateModified`, `author`).
7. **Validation** — Paste production URLs into [Rich Results Test](https://search.google.com/test/rich-results); fix errors before considering 0.2 done.

- [ ] **Homepage** → `LocalBusiness` + `Organization` + `AggregateRating` (when reviews exist)
- [ ] **Service pages** → `Service` + `FAQPage`
- [ ] **Portfolio pages** → `CreativeWork`
- [ ] **Blog posts** → `Article` with `datePublished` + `dateModified`
- [ ] **Contact page** → `LocalBusiness` with `address`, `telephone`, `openingHours`
- [ ] Verify rich results in [Google Rich Results Test](https://search.google.com/test/rich-results)

### 0.3 Google Business Profile

- [ ] Claim / optimize Google Business Profile (if not done)
- [ ] Add all services, photos, business hours
- [ ] Enable messaging
- [ ] Set up review request link

### 0.4 Google Search Console verification

Google Search Console (GSC) offers two methods to prove site ownership. Use one.

Recommended method — HTML file:

- Download the verification file from GSC.
- Upload it to: `https://www.webnexdesigns.com/` (place it at the root).
- To stay verified, do not remove the file even after verification succeeds.

Alternative method — HTML meta tag:

- Copy this meta tag:

```html
<meta
  name="google-site-verification"
  content="6htZ7Q6O9eFvAuCz79ClFK13x8zz3k3BG5ufNHrv0ho"
/>
```

- Paste it into the homepage `<head>` section, before the first `<body>` tag.
- To stay verified, do not remove the meta tag even after verification succeeds.

Tracking:

- [ ] Complete GSC verification using the method you choose
- [ ] Confirm site appears in GSC and start Coverage + Indexing monitoring

### 0.5 Site-wide branding & consistent layout (ongoing)

**Note — branding style already exists in docs:** [`docs/SKILLS.md`](SKILLS.md) and [`.cursor/rules/design-system.mdc`](../.cursor/rules/design-system.mdc) define tokens, typography, buttons, cards, and section patterns. The **gap is not “write the brand from scratch”** — it is **applying** that system consistently and retiring legacy patterns (inline styles, page-specific `globals.css` locks, mixed `max-w-*` / padding) so every route looks like the same product.

**Problem (experience):** Across the **whole site**, pages do not feel like one product: different spacing, different section shells, mixed typography and inline styles, and routes that each evolved separately. The goal is **one coherent Webnex Designs brand**—predictable rhythm, inset, headings, CTAs, and cards—so no template reads as an unrelated “mess” next to another.

**Layout principle (non-hero content):** Except intentional full-bleed **hero** treatments, **no block content should sit flush against the viewport edge.** Headings, body copy, lists, and images inside standard sections must sit inside a **bounded horizontal band** (consistent `padding-inline` / container), at every breakpoint. Examples of violations: headings like “Why Webnex Designs ?” hard-aligned to the screen edge; arbitrary vertical gaps while horizontal rhythm changes by route.

**Problem (technical):** Legacy [`app/globals.css`](../app/globals.css) “layout lock” rules (e.g. `min-width: 769px` + `width: 50%` + large `gap`) fight Tailwind breakpoints. Section components use different shells (`px-6` vs none vs inline styles), so padding and gaps are inconsistent.

**Deliverables — single style guide for the whole website (document first, then migrate):**

1. **Brand + UI source of truth:** Consolidate **layout, typography, color usage, buttons, cards, and section spacing** into one place—primarily [`docs/SKILLS.md`](SKILLS.md) (expand §1–§4 as needed) and a short “Site-wide patterns” subsection in [`docs/ARCHITECTURE.md`](ARCHITECTURE.md). Ensure [`.cursor/rules/design-system.mdc`](../.cursor/rules/design-system.mdc) points agents at that single guide so new pages don’t invent new patterns.
2. **Canonical section shell** (every standard marketing / content block site-wide): e.g. outer `<section>` + inner `max-w-[1240px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12` (exact token values per SKILLS). Hero is the defined exception; **all other routes** (home, about, every service, portfolio, contact, packages, forms, legal) migrate toward this shell over time.
3. **Hero exception:** Define what counts as “hero” per route; only heroes may be edge-to-edge; everything below uses the shell.
4. **Migration order (whole site):** Tier 1: `/`, `/about-us`, top `/services/*`. Tier 2: remaining `/services/*`, `/contact-us`, `/portfolio`, `/packages`. Tier 3: forms, `/privacy-policy`, `/terms-and-conditions`, any stragglers. As each area adopts the guide, **remove or narrow** page-specific `!important` locks in `globals.css` instead of adding new exceptions.
5. **Incremental fixes** before full migration are allowed, but each fix must **align with** the documented shell and tokens—not new one-offs.

Tracking:

- [x] About Us: Mission + Why stack on tablet; two-column from 1024px; hero lower block padding aligned with service hero
- [ ] **Expand SKILLS.md + ARCHITECTURE** — site-wide branding checklist (layout shell, type scale, buttons, cards, hero rule) and link from `design-system.mdc`
- [ ] **Route audit (whole site):** flush-to-edge content and missing horizontal inset on `/`, `/about-us`, `/services/*`, `/contact-us`, `/portfolio`, `/packages`, key forms
- [ ] Audit `/services/*` and homepage for `md:flex-row` + global locks (769–1023 squeeze)
- [ ] Align `.cursor/rules/design-system.mdc` with the single guide once stable

---

## Phase 1 — Trust & Social Proof (Week 2–4)

The highest-leverage fixes. Every other marketing effort is less efficient without these.

### 1.1 Clutch Profile — URGENT

```
Action: Launch today
Timeline: First reviews within 30 days
Owner: Wali / client success
```

- [ ] Create verified Clutch profile at [clutch.co/get-listed](https://clutch.co/get-listed)
- [ ] Contact every past client — provide direct Clutch review link
- [ ] Target: 3 verified Clutch reviews within 60 days (each one is a DR-boosting backlink)
- [ ] Add Clutch widget to homepage and relevant service pages once reviews exist

### 1.2 Trustpilot — Systematic Review Generation

```
Target: 3–5 new reviews/month
Current: 8 total
```

- [ ] Set up automated post-project email sequence requesting Trustpilot review
- [ ] Add direct review link to all client offboarding communications
- [ ] Display Trustpilot widget on homepage (stars visible in SERPs via AggregateRating schema)

### 1.3 Third-Party Portfolio Platforms

- [ ] Create Behance profile — post 3 project case studies with detailed breakdowns
- [ ] Create Dribbble profile — post shot-per-project (links back = domain authority)
- [ ] Submit one standout project to CSS Design Awards or Awwwards (even nomination = backlink)

### 1.4 Case Studies — 3 Flagship Pages

Structure: Challenge → Approach → Results → Quote → Tech Stack
See `copy-messaging.mdc` for exact content structure.

Target case studies (pick strongest past work):

- [ ] **Case Study 1:** eCommerce or Shopify client (high search demand)
- [ ] **Case Study 2:** Local service business (SEO angle)
- [ ] **Case Study 3:** B2B / professional services client

For each case study:

- [ ] Create Payload `portfolio` entry with full `body` content
- [ ] Add `results` field (metrics — used in schema + SERP snippets)
- [ ] Add JSON-LD `CreativeWork` schema with `description` pulling from results field
- [ ] Add page to `next-sitemap.config.js` `additionalPaths` with `priority: 0.9`
- [ ] Run `npx tsc --noEmit` + `npm run build` before publishing

---

## Phase 2 — SEO & Content Strategy (Week 4–8)

### 2.1 Homepage — Full Copy Rewrite

See `copy-messaging.mdc` for detailed rules. Key changes:

| Element          | Current (Bad)                   | Target                                                |
| ---------------- | ------------------------------- | ----------------------------------------------------- |
| H1               | "Affordable web design and SEO" | Outcome-first headline with social proof number       |
| Hero subtext     | Generic feature list            | Specific result + who it's for                        |
| Primary CTA      | Likely generic                  | "Get a Free Quote" or "Get My Free SEO Audit"         |
| Social proof row | Missing or thin                 | Trustpilot rating + Clutch badge + client logos       |
| Results section  | Likely absent                   | 3 stat cards: measurable client outcomes with numbers |

Implementation checklist:

- [ ] Rewrite hero H1 and subtitle
- [ ] Replace "affordable" language throughout site
- [ ] Add a results/stats strip (organic traffic %, clients served, years operating)
- [ ] Add logos strip if named clients consent
- [ ] Add Trustpilot widget in hero or immediately below

### 2.2 Service Pages — One Per Core Service

For each service page, follow the `AGENTS.md` "Adding a New Service Page" workflow.

Priority order (highest search demand first):

- [ ] Web Design / Web Development
- [ ] SEO Services
- [ ] eCommerce Design
- [ ] Digital Marketing
- [ ] Branding & Logo Design

Each service page needs:

- [ ] `generateMetadata()` — title formula: `"[Service] Agency | Webnex Designs"`
- [ ] `<JsonLd>` with `@type: Service`
- [ ] `<JsonLd>` with `@type: FAQPage` (5–8 common questions per service)
- [ ] CTA section → `/contact` or `/packages`
- [ ] Link to 1–2 related case studies

### 2.3 Blog Content Strategy — 2 Posts/Month

Content targets (high-intent, long-tail):

```
Month 1:
  "How to Choose a Web Design Agency in [City/Region]"
  "What Does Website Redesign Cost in 2026?"

Month 2:
  "Web Design for [Target Vertical] Businesses — What to Expect"
  "How Long Does SEO Take? A Realistic Timeline"

Month 3:
  "[Agency] vs DIY Website Builder — Which Is Right for Your Business?"
  "Core Web Vitals Explained: Why Your Site Speed Affects Sales"
```

For each post, follow `AGENTS.md` "Adding a New Blog Post" workflow:

- [ ] `@type: Article` schema with `datePublished`
- [ ] `<BreadcrumbList>` JsonLd
- [ ] Internal links to 2–3 service pages
- [ ] CTA at end → relevant service page or contact

### 2.4 Local SEO

If geographic focus exists:

- [ ] Add address + city to `LocalBusiness` schema on homepage
- [ ] Create `app/(marketing)/[city]/page.tsx` for primary target city (follow AGENTS.md "Adding a New Page")
- [ ] Optimize Google Business Profile for local keywords
- [ ] Build citations: Yelp, Yellow Pages, local chamber of commerce

---

## Phase 3 — Positioning & Conversion (Week 6–10)

### 3.1 Choose a Niche (Strategic Decision — Owner Required)

Options:

- **Vertical focus:** Healthcare / Legal / Restaurants / eCommerce brands $1M–$10M
- **Service focus:** "The conversion optimization agency" — CRO as lead service
- **Geographic:** "#1 web agency in [City]" with local dominance content

Action:

- [ ] Identify top 3 most profitable past client types
- [ ] Build one dedicated vertical landing page for that niche
- [ ] Write one case study from that vertical
- [ ] Update homepage messaging to reference the niche

### 3.2 Packages Page

- [ ] Rewrite pricing page copy — lead with outcomes, not features
- [ ] Add FAQ section with `FAQPage` JSON-LD
- [ ] Add "most popular" badge to middle tier
- [ ] Add CTA under each tier → `/contact?package=[name]` with pre-filled context
- [ ] A/B test CTA copy (if analytics infra supports it)

### 3.3 Contact Form — Conversion Optimization

- [ ] Add social proof near form (Trustpilot score, client logos)
- [ ] Add expected response time ("We respond within 1 business day")
- [ ] Add form progress state (loading → success → redirect to /thankyou)
- [ ] Confirm `trackEvent({ name: 'contact_form_submit' })` fires on success
- [ ] Add UTM parameter capture to form data (pass source to Resend email)

---

## Phase 4 — Technical Performance (Ongoing)

### 4.1 Core Web Vitals

Run before every major deployment:

```bash
npx lighthouse https://webnexdesigns.com --only-categories=performance,seo,accessibility
```

Targets:

- LCP < 2.5s (hero image must have `priority` prop)
- CLS < 0.1 (all images need `width` + `height`)
- INP < 200ms (minimize client-side JS on key pages)

- [ ] Audit hero image: confirm `priority` prop present
- [ ] Audit all images: confirm `width` and `height` explicit
- [ ] Check bundle size: `npm run build` → review chunk sizes
- [ ] Lazy-load below-fold heavy components with `next/dynamic`

### 4.2 Infrastructure — Planned Services (from ARCHITECTURE.md)

When each is added, update `ARCHITECTURE.md` + create `.cursor/rules/[service].mdc`:

| Service              | Priority   | Notes                                                    |
| -------------------- | ---------- | -------------------------------------------------------- |
| Upstash Redis        | **High**   | Rate limit `/api/contact` — low risk, free tier          |
| Sentry               | **Medium** | Error monitoring — `@sentry/nextjs` wraps next.config.ts |
| Microsoft Clarity    | **Medium** | Free heatmaps — confirms UX issues without privacy risk  |
| Cloudflare Turnstile | **Low**    | Bot protection on contact form                           |

### 4.3 Media Storage

Current: local disk (breaks on Vercel's ephemeral filesystem)

- [ ] Add `@payloadcms/storage-vercel-blob`
- [ ] Set `BLOB_READ_WRITE_TOKEN` env var
- [ ] Update Media collection config
- [ ] Update `ARCHITECTURE.md` Current Stack table

### 4.4 Security Headers

Already configured in `next.config.ts` headers(). Verify:

- [ ] [SecurityHeaders.com](https://securityheaders.com) scan → A grade minimum
- [ ] CSP header present and correctly scoped
- [ ] `X-Frame-Options: DENY` ← protects against clickjacking

---

## Phase 5 — Capability Expansion (Month 3+)

Audit-identified missing services that unlock premium deal flow:

### 5.1 CRO (Conversion Rate Optimization)

- Add as service page + case study with before/after metrics
- Tool: Microsoft Clarity (free heatmaps) as reporting layer

### 5.2 Web Accessibility Audits (WCAG 2.2)

- ADA compliance lawsuits increasing — premium service line
- Use axe + WAVE + manual testing in delivery workflow
- Add `accessibility.mdc` to `.cursor/rules/` (already done)

### 5.3 Analytics & Reporting Dashboards

- Monthly GA4 + GSC reporting is baseline for retained clients
- Add Looker Studio template to service delivery

### 5.4 AI-Assisted Content Workflows

- Offer as retainer add-on: AI-assisted content briefs + human editing
- Position as speed + scale, not replacement

---

## Definition of Done — Any Task

From `AGENTS.md` — copy here for reference:

- [ ] Feature works as described
- [ ] `npx tsc --noEmit` — zero errors
- [ ] `npm run build` — clean build
- [ ] Every new public page has `generateMetadata()` and `<JsonLd>` schema
- [ ] `ARCHITECTURE.md` updated if any new service or collection was added
- [ ] No `console.log` in production paths
- [ ] No commented-out dead code

---

## Tracking Progress

Use this section to track phase completion dates.

| Phase                          | Started  | Done | Notes         |
| ------------------------------ | -------- | ---- | ------------- |
| Phase 0 — Critical Fixes       | Mar 2026 | —    | robots.txt ✅ |
| Phase 1 — Trust & Social Proof | —        | —    |               |
| Phase 2 — SEO & Content        | —        | —    |               |
| Phase 3 — Positioning          | —        | —    |               |
| Phase 4 — Technical            | —        | —    |               |
| Phase 5 — Capability Expansion | —        | —    |               |
