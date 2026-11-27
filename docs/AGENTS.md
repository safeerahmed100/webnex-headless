# AGENTS.md — webnexdesigns.com

> Behavioral rules and task workflows for any AI agent working in this repo.
> Technical patterns live in `.cursor/rules/*.mdc` (repo root).
> Stack details live in `ARCHITECTURE.md`.

**Precondition:** Workflows below that mention Payload collections, `lib/payload/queries.ts`, or `generate:types` apply **after** the CMS migration. Until then, prefer editing `app/` and `components/` JS files and existing API routes.

---

## General Behavior

- **Mark completed steps as done** — when working through any multi-step task, check off
  each step as it completes. Never leave a plan in an ambiguous half-done state.
- **Never leave a task partially complete without a clear note** — if blocked or interrupted,
  add a `// TODO:` comment at the exact stopping point with a one-line explanation.
- **Ask before refactoring** — if a cleaner solution requires touching unrelated code,
  flag it as a follow-up rather than bundling it in silently.
- **Prefer explicit over clever** — readable code over one-liners. Small team, may onboard
  other developers.
- **One concern per task** — do not bundle unrelated changes.

---

## Workflows — Follow These Exactly

### Adding a New Portfolio Case Study

- [ ] Create the Payload entry in the `portfolio` collection (or confirm schema supports it)
- [ ] Run `npm run generate:types` if the schema was modified
- [ ] Add or verify `getPortfolioItem(slug)` and `getAllPortfolioSlugs()` in `lib/payload/queries.ts`
- [ ] Verify `app/(marketing)/portfolio/[slug]/page.tsx` exists — create if not
- [ ] Add `generateMetadata()` to the page — title, description, OG image, canonical URL
- [ ] Add `<JsonLd>` with `@type: CreativeWork` schema on the page
- [ ] Add `results` field content if available (used in schema + on-page proof)
- [ ] Confirm portfolio slug is included in `next-sitemap.config.js` `additionalPaths`
- [ ] Confirm `/portfolio` is NOT in `Disallow` in `public/robots.txt`
- [ ] Run `npx tsc --noEmit` — zero errors
- [ ] Run `npm run build` — clean build

---

### Adding a New Service Page

- [ ] Create the Payload entry in the `services` collection (or confirm schema supports it)
- [ ] Run `npm run generate:types` if the schema was modified
- [ ] Add or verify `getService(slug)` and `getAllServiceSlugs()` in `lib/payload/queries.ts`
- [ ] Verify `app/(marketing)/services/[slug]/page.tsx` exists — create if not
- [ ] Add `generateMetadata()` — title format: `[Service Name] Agency | Webnex Designs`
- [ ] Add `<JsonLd>` with `@type: Service` schema
- [ ] Add `<JsonLd>` with `@type: FAQPage` schema if the page has an FAQ section
- [ ] Add a CTA section pointing to `/contact` or `/packages`
- [ ] Confirm service slug is included in `next-sitemap.config.js`
- [ ] Run `npx tsc --noEmit` — zero errors

---

### Adding a New Blog Post / Article Page

- [ ] Confirm `posts` collection schema has all required fields (`title`, `slug`, `body`, `seoDescription`, `publishedAt`, `status`)
- [ ] Run `npm run generate:types` if schema was modified
- [ ] Add or verify `getPost(slug)` and `getAllPostSlugs()` in `lib/payload/queries.ts`
- [ ] Verify `app/(marketing)/blog/[slug]/page.tsx` exists — create if not
- [ ] Add `generateMetadata()` — title format: `[Post Title] | Webnex Designs`
- [ ] Add `<JsonLd>` with `@type: Article` schema including `datePublished` and `dateModified`
- [ ] Add `<BreadcrumbList>` JsonLd for Blog > [Post Title]
- [ ] Confirm post slug is included in `next-sitemap.config.js`
- [ ] Run `npx tsc --noEmit` — zero errors

---

### Adding a New Payload Collection

- [ ] Create `collections/[Name].ts` following the standard schema pattern
- [ ] Fields: every collection needs `title`, `slug` (auto from title), `status` (draft/published), `publishedAt`
- [ ] Images: every image field uses `type: 'upload'` with `relationTo: 'media'` and a required `alt` sub-field
- [ ] Add `afterChange` hook that fires `POST /api/revalidate?tag=[collection-slug]`
- [ ] Register the collection in `payload.config.ts`
- [ ] Run `npm run generate:types`
- [ ] Add query functions to `lib/payload/queries.ts` — always filter by `status: published`
- [ ] Create the corresponding page route in `app/(marketing)/`
- [ ] Add slugs to `next-sitemap.config.js` `additionalPaths`
- [ ] **Update `ARCHITECTURE.md`** — add a row to the Collection Map table
- [ ] Run `npx tsc --noEmit` — zero errors

---

### Adding a New Page (Static or Dynamic)

- [ ] Create `app/(marketing)/[page-name]/page.tsx`
- [ ] Confirm it is inside the `(marketing)` route group so it inherits site nav/footer layout
- [ ] Export `generateMetadata()` or `export const metadata` — title, description, canonical, OG
- [ ] Add a `<JsonLd>` schema component appropriate to the page type
- [ ] Add the page URL to `next-sitemap.config.js` if it won't be auto-discovered
- [ ] If the page should NOT be indexed (e.g. thankyou), add it to `Disallow` in `public/robots.txt`
- [ ] Run `npx tsc --noEmit` — zero errors

---

### Adding a New UI Section Component

- [ ] Create `components/sections/[ComponentName].tsx`
- [ ] Use a named export — no `export default`
- [ ] Define `[ComponentName]Props` interface in the same file
- [ ] Server Component by default — only add `"use client"` if hooks or browser APIs are needed
- [ ] Use `next/image` for any images — never bare `<img>`
- [ ] Tailwind classes only — no inline styles, no hardcoded hex colours
- [ ] If the component fires analytics events, use `trackEvent()` from `lib/analytics.ts`

---

### Adding a New Middleware or External Service

- [ ] **Update `ARCHITECTURE.md`** — add to Current Stack table, update diagram, remove from Planned table
- [ ] Add and Zod-validate new env vars in `lib/schema/env.ts`
- [ ] Document new env vars in `ARCHITECTURE.md` Environment Variables section
- [ ] Create or update `.cursor/rules/[service].mdc` with usage patterns for the service
- [ ] Add a health check for the new service in `app/api/healthz/route.ts`
- [ ] Block any new internal routes in `public/robots.txt` (e.g. `/admin`, `/api`)
- [ ] Run `npx tsc --noEmit` — zero errors

---

### Adding a New API Route

- [ ] Create `app/api/[route-name]/route.ts`
- [ ] Validate the request body with a Zod schema from `lib/schema/`
- [ ] Always check `Content-Type` header before parsing body
- [ ] Return typed `NextResponse.json()` — never bare `Response`
- [ ] Add error handling: ZodError → 400, unknown error → 500
- [ ] Add `Disallow: /api/` to `public/robots.txt` if not already present (it is)
- [ ] If the route is publicly callable, add rate limiting (Upstash Redis — see Planned in ARCHITECTURE.md)
- [ ] Add the route to the health check if it represents a persistent service dependency

---

## Definition of Done

A task is only complete when ALL of the following are true:

- [ ] The feature or fix works as described
- [ ] `npx tsc --noEmit` passes with zero errors
- [ ] `npm run build` succeeds cleanly
- [ ] Every new public page has `generateMetadata()` and a `<JsonLd>` schema
- [ ] `ARCHITECTURE.md` is updated if any new service or collection was added
- [ ] No `console.log` in production code paths
- [ ] No commented-out dead code left behind
- [ ] No new `Disallow` entries for public marketing pages in `robots.txt`
