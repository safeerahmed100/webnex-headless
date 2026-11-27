# SKILLS.md — webnexdesigns.com

> Master reference for design system, brand identity, component patterns, copy guidelines,
> and Cursor rule sources. Read this before touching any UI component or page.
>
> Stack: **Next.js 16 · Tailwind CSS v4 · Payload CMS v3 (target)** — production code may still be **JavaScript**; see [`GAP.md`](GAP.md).
>
> **Cursor:** machine-consumable snippets live in **`.cursor/rules/design-system.mdc`** at the repo root (next to this `docs/` folder).

---

## Table of Contents

1. [Brand Identity & Design Tokens](#1-brand-identity--design-tokens)
2. [Typography System](#2-typography-system)
3. [Component Patterns & Classes](#3-component-patterns--classes)
4. [Layout & Spacing Rules](#4-layout--spacing-rules)
5. [Animation & Motion](#5-animation--motion)
6. [Copy & Messaging Rules](#6-copy--messaging-rules)
7. [Accessibility Baseline](#7-accessibility-baseline)
8. [Image & Media Rules](#8-image--media-rules)
9. [Tailwind v4 Usage Notes](#9-tailwind-v4-usage-notes)
10. [Cursor Rule Sources](#10-cursor-rule-sources)

---

## 1. Brand Identity & Design Tokens

### The Brand in One Sentence

Webnex Designs is a **results-first** web design and digital marketing agency.
Every design decision should reinforce: _clarity, credibility, forward momentum_.

### Tailwind v4 Token File

Tokens live in `app/globals.css` using the `@theme` directive (Tailwind v4 replaces `tailwind.config.ts` for tokens).

```css
/* app/globals.css */
@import "tailwindcss";

@theme {
  /* ─── Brand Palette ─── */
  --color-sky-50: #f0f7ff;
  --color-sky-100: #dbeeff;
  --color-sky-200: #b8dcff;
  --color-sky-300: #7abfff;
  --color-sky-400: #3a9ef5;
  --color-sky-500: #1a7fd4; /* PRIMARY — main brand blue */
  --color-sky-600: #1363aa;
  --color-sky-700: #0f4a80;
  --color-sky-800: #0d3460;
  --color-sky-900: #0a2040;

  --color-midnight-900: #070f1c; /* richest dark — hero backgrounds */
  --color-midnight-800: #0d1b2e;
  --color-midnight-700: #112338;

  --color-accent-400: #f59e3a; /* ACCENT — warm gold/amber for CTAs, highlights */
  --color-accent-500: #d97706;
  --color-accent-600: #b45309;

  --color-neutral-50: #f8fafc;
  --color-neutral-100: #f1f5f9;
  --color-neutral-200: #e2e8f0;
  --color-neutral-400: #94a3b8;
  --color-neutral-600: #475569;
  --color-neutral-800: #1e293b;
  --color-neutral-900: #0f172a;

  --color-success: #22c55e;
  --color-error: #ef4444;
  --color-warning: #f59e0b;

  /* ─── Semantic Aliases (use these in components) ─── */
  --color-brand: var(--color-sky-500);
  --color-brand-dark: var(--color-sky-700);
  --color-brand-light: var(--color-sky-100);
  --color-cta: var(--color-accent-400);
  --color-cta-hover: var(--color-accent-500);

  --color-surface: var(--color-neutral-50);
  --color-surface-raised: #ffffff;
  --color-border: var(--color-neutral-200);
  --color-text-primary: var(--color-neutral-900);
  --color-text-secondary: var(--color-neutral-600);
  --color-text-on-brand: #ffffff;

  /* ─── Typography ─── */
  --font-sans: "Inter Variable", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;

  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.875rem;
  --text-4xl: 2.25rem;
  --text-5xl: 3rem;
  --text-6xl: 3.75rem;

  /* ─── Spacing Scale (overrides) ─── */
  --spacing-section: 6rem; /* section top/bottom padding */
  --spacing-container: 1.5rem; /* container horizontal padding */

  /* ─── Border Radius ─── */
  --radius-sm: 0.375rem;
  --radius-md: 0.75rem;
  --radius-lg: 1rem;
  --radius-xl: 1.5rem;
  --radius-pill: 9999px;

  /* ─── Shadows ─── */
  --shadow-card:
    0 4px 24px -4px rgb(0 0 0 / 0.08), 0 1px 4px -1px rgb(0 0 0 / 0.04);
  --shadow-raised: 0 12px 40px -8px rgb(0 0 0 / 0.14);
  --shadow-brand: 0 8px 24px -4px rgb(26 127 212 / 0.35);

  /* ─── Transitions ─── */
  --transition-base: 150ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-smooth: 300ms cubic-bezier(0.4, 0, 0.2, 1);
}
```

> ⚠️ **Confirm the exact brand hex values with the client/designer before shipping.**
> The palette above is designed to be on-brand for Webnex but may need adjustment.
> Update this file and `SKILLS.md` in sync if colors change.

### Brand Rules (Non-Negotiable)

- **Never use inline hex values.** Always use Tailwind token classes (`text-sky-500`, `bg-accent-400`).
- **Primary actions:** `bg-cta` (accent gold). Secondary: `bg-brand` (sky blue). Destructive: `bg-error`.
- **Dark sections** use `bg-midnight-900` or `bg-midnight-800` with white text — never arbitrary darks.
- **Gradients** are permitted on hero sections only: `from-midnight-900 to-sky-800`.
- **The brand mark / logo SVG is the single source of truth.** Never recreate it in code. Import from `/public/logo.svg`.

---

## 2. Typography System

### Font Usage

| Role                | Font              | Tailwind Class        |
| ------------------- | ----------------- | --------------------- |
| Body, UI, labels    | Inter Variable    | `font-sans` (default) |
| Headings, hero copy | Plus Jakarta Sans | `font-display`        |
| Monospace (code)    | JetBrains Mono    | `font-mono`           |

### Heading Scale

```tsx
// H1 — Page hero, one per page
<h1 className="font-display text-5xl font-bold leading-tight tracking-tight text-neutral-900 lg:text-6xl">
  {title}
</h1>

// H2 — Section headings
<h2 className="font-display text-3xl font-bold leading-snug text-neutral-900 lg:text-4xl">
  {title}
</h2>

// H3 — Card titles, feature headings
<h3 className="font-display text-xl font-semibold text-neutral-900 lg:text-2xl">
  {title}
</h3>

// Body large — intro paragraphs, lead text
<p className="text-lg leading-relaxed text-neutral-600">
  {copy}
</p>

// Body — default paragraph
<p className="text-base leading-relaxed text-neutral-600">
  {copy}
</p>

// Caption / meta
<span className="text-sm text-neutral-400">{meta}</span>
```

### Typography Rules

- **Never set `text-black` or `text-white` directly.** Use semantic tokens (`text-primary`, `text-on-brand`).
- **Line length:** prose content must have `max-w-prose` or equivalent (`max-w-2xl` on wider layouts).
- **Letter spacing:** Hero headings get `tracking-tight`. Normal headings: `tracking-normal`.
- **Font weight:** Display headings use `font-bold` (700). UI labels: `font-medium` (500). Body: `font-normal`.

---

## 3. Component Patterns & Classes

### Buttons

```tsx
// ─── Primary CTA (accent gold) ───
// Use for the #1 conversion action on any page
<button className="inline-flex items-center gap-2 rounded-pill bg-accent-400 px-6 py-3
  text-sm font-semibold text-white shadow-brand transition-all duration-150
  hover:bg-accent-500 hover:-translate-y-0.5 hover:shadow-raised
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2
  active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed">
  Get a Free Quote
  <ArrowRight className="h-4 w-4" />
</button>

// ─── Secondary (brand blue) ───
// Use for supporting CTAs, secondary paths
<button className="inline-flex items-center gap-2 rounded-pill bg-sky-500 px-6 py-3
  text-sm font-semibold text-white transition-all duration-150
  hover:bg-sky-600 hover:-translate-y-0.5
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2">
  View Portfolio
</button>

// ─── Ghost / Outline ───
<button className="inline-flex items-center gap-2 rounded-pill border border-neutral-200 bg-white
  px-6 py-3 text-sm font-semibold text-neutral-800 transition-all duration-150
  hover:border-sky-500 hover:text-sky-600
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2">
  Learn More
</button>

// ─── Text link ───
<a className="font-medium text-sky-600 underline-offset-2 hover:underline focus-visible:outline-none
  focus-visible:ring-1 focus-visible:ring-sky-500 rounded">
  See case study →
</a>
```

**Button rules:**

- Every `<button>` needs `focus-visible:ring-*` for keyboard accessibility.
- Every `<button>` and `<a>` must have a minimum touch target of 44×44px (use `min-h-[44px]` if needed).
- CTAs that fire analytics events: import `trackEvent()` from `lib/analytics.ts` — never raw `gtag`.

### Cards

```tsx
// ─── Portfolio / Service card ───
<article className="group relative rounded-xl bg-white p-6 shadow-card
  ring-1 ring-neutral-100
  transition-all duration-300 hover:shadow-raised hover:-translate-y-1">
  {/* Card content */}
</article>

// ─── Testimonial card ───
<blockquote className="rounded-xl bg-sky-50 p-8 ring-1 ring-sky-100">
  <p className="text-base italic leading-relaxed text-neutral-700">&ldquo;{quote}&rdquo;</p>
  <footer className="mt-4 flex items-center gap-3">
    <Image src={avatar} alt={`${name}, ${title}`} width={40} height={40} className="rounded-full" />
    <div>
      <p className="text-sm font-semibold text-neutral-900">{name}</p>
      <p className="text-xs text-neutral-500">{title} · {company}</p>
    </div>
  </footer>
</blockquote>

// ─── Stat / metric card ───
<div className="rounded-xl bg-gradient-to-br from-sky-500 to-sky-700 p-6 text-white">
  <p className="font-display text-4xl font-bold">{metric}</p>
  <p className="mt-1 text-sm text-sky-200">{label}</p>
</div>
```

### Section Wrappers

```tsx
// ─── Standard section ───
<section className="py-section">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    {/* content */}
  </div>
</section>

// ─── Dark hero section ───
<section className="relative overflow-hidden bg-midnight-900 py-24 lg:py-32">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    {/* content */}
  </div>
</section>

// ─── Alternate (light tinted) section ───
<section className="bg-neutral-50 py-section">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    {/* content */}
  </div>
</section>
```

### Badges / Tags

```tsx
// Service tag
<span className="inline-block rounded-pill bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
  SEO
</span>

// Result badge (used in case studies)
<span className="inline-flex items-center gap-1 rounded-pill bg-success/10 px-3 py-1
  text-xs font-semibold text-green-700">
  <TrendingUp className="h-3 w-3" />
  +67% organic traffic
</span>
```

### Form Inputs

```tsx
<div className="flex flex-col gap-1.5">
  <label htmlFor={id} className="text-sm font-medium text-neutral-800">
    {label}
    {required && (
      <span className="ml-1 text-error" aria-hidden="true">
        *
      </span>
    )}
  </label>
  <input
    id={id}
    type={type}
    className="rounded-lg border border-neutral-200 bg-white px-4 py-3
      text-base text-neutral-900 placeholder:text-neutral-400
      transition-all duration-150
      focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20
      invalid:border-error"
    aria-required={required}
    aria-describedby={error ? `${id}-error` : undefined}
  />
  {error && (
    <p id={`${id}-error`} role="alert" className="text-sm text-error">
      {error}
    </p>
  )}
</div>
```

---

## 4. Layout & Spacing Rules

### Container Widths

| Use               | Class                                    |
| ----------------- | ---------------------------------------- |
| Marketing content | `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` |
| Prose / blog      | `max-w-3xl mx-auto px-4 sm:px-6`         |
| Narrow forms      | `max-w-xl mx-auto`                       |
| Full bleed        | (no container — direct child of section) |

### Section Rhythm

```
Page hero:         py-24 lg:py-32
Standard sections: py-16 lg:py-24 (= py-section token)
Tight sections:    py-12 lg:py-16
Footer:            py-12
```

Between section elements, use `space-y-*` instead of individual margins:

```tsx
<div className="space-y-4">   {/* tight: list items, card content */}
<div className="space-y-6">   {/* default: form fields, feature rows */}
<div className="space-y-12">  {/* loose: between major section blocks */}
```

### Grid Patterns

```tsx
// Feature grid (3-up)
<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

// Portfolio grid (masonry-style, 2-up on tablet, 3-up on desktop)
<div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

// Two-column (copy + image / form)
<div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">

// Stats row
<div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
```

### Responsive Breakpoints (Tailwind defaults — do not change)

| Prefix | Min width | Use          |
| ------ | --------- | ------------ |
| (none) | 0px       | Mobile first |
| `sm:`  | 640px     | Large phones |
| `md:`  | 768px     | Tablets      |
| `lg:`  | 1024px    | Desktop      |
| `xl:`  | 1280px    | Wide desktop |
| `2xl:` | 1536px    | Very wide    |

---

## 5. Animation & Motion

### Principles

- **Purposeful only.** No animations that don't serve communication or hierarchy.
- **Respect `prefers-reduced-motion`.** All transitions must check for this.
- **Duration scale:** micro 100ms → element 200ms → section 400ms → page 600ms.

### Tailwind Animation Classes (Custom — add to globals.css)

```css
@keyframes fade-up {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@theme {
  --animate-fade-up: fade-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
  --animate-fade-in: fade-in 0.4s ease both;
}
```

```tsx
// ─── Scroll-triggered entrance (use Intersection Observer or CSS @starting-style) ───
<div className="animate-fade-up [animation-delay:200ms] motion-reduce:animate-none">
  {content}
</div>

// ─── Hover state lift ───
<div className="transition-transform duration-200 hover:-translate-y-1 motion-reduce:hover:translate-y-0">

// ─── Loading skeleton ───
<div className="animate-pulse rounded-lg bg-neutral-100 motion-reduce:animate-none" />
```

### Framer Motion (if added later)

If Framer Motion is added to the stack:

- Update `ARCHITECTURE.md` Current Stack table.
- Use only in `"use client"` components — never Server Components.
- Always wrap with `useReducedMotion()` check.

---

## 6. Copy & Messaging Rules

> Derived from the March 2026 audit. These rules apply to ALL copy written for the site
> — headings, CTAs, meta descriptions, alt text, schema markup, and email content.

### Core Messaging Framework

```
BEFORE (avoid):                    AFTER (use):
"Affordable web design"       →    "Sites that convert. Measurable results."
"Innovative solutions"        →    "Built with [specific tech] to solve [specific problem]"
"Full-service agency"         →    "Web design and SEO for [target vertical if known]"
"Your company has a right to shine" → "[Client type] grew organic traffic 43% in 6 months"
"Quantifiable outcomes"       →    "67% more online enquiries in 90 days — here's how →"
```

### Headline Formula

```
[Specific result] for [specific buyer] — without [common pain point]
Examples:
  "More enquiries from your website. Guaranteed or we fix it free."
  "We built [Client] a site that increased bookings 43%. Yours is next."
```

### CTA Copy Rules

- Primary CTA: action + outcome. `"Get a Free Quote"`, `"See How We Do It"`, `"Start Your Project"`
- Never: `"Click Here"`, `"Submit"`, `"Learn More"` (generic, zero context)
- Every CTA that fires a GA4 event must use `trackEvent()` — the event name must match the CTA text intent

### Meta Description Formula (120–160 chars)

```
[Webnex Designs] + [primary service] + [specific outcome signal] + [call to action]
Example: "Webnex Designs builds conversion-focused websites and SEO strategies.
          See how our clients grow organic traffic 40%+. Get your free audit."
```

### Testimonial Requirements (for content editors)

- Full name required — not "Jane D." or anonymous
- Job title + company required
- At minimum one specific outcome or project referenced
- Star rating must be reflected in `AggregateRating` schema on the page

### Case Study Structure (mandatory for all portfolio pages)

```
1. Challenge      — what the client's problem was before working with Webnex
2. Approach       — what specifically was built/changed and why
3. Results        — measurable outcomes with numbers (traffic %, revenue $, time to rank)
4. Quote          — full name, title, company
5. Technologies   — what was used (for SEO + credibility signals)
```

---

## 7. Accessibility Baseline

> Webnex sells web design. Their own site must pass WCAG 2.2 AA flawlessly.
> Accessibility failures are a client trust-killer and a liability risk.

### Colour Contrast (Enforce These in Components)

| Pairing                  | Ratio Required | Check                                 |
| ------------------------ | -------------- | ------------------------------------- |
| Body text on white       | 4.5:1 AA       | `text-neutral-900` on `bg-white` ✅   |
| Body text on sky-50      | 4.5:1 AA       | `text-neutral-700` on `bg-sky-50` ✅  |
| White text on sky-500    | 4.5:1 AA       | Verify at design token confirmation   |
| White text on accent-400 | 4.5:1 AA       | Verify at design token confirmation   |
| Placeholder text         | 3:1 AA         | `text-neutral-400` — borderline, test |

Check tool: https://webaim.org/resources/contrastchecker/

### Interactive Elements

```tsx
// ✅ Every interactive element needs visible focus
// Never `outline-none` without a custom `focus-visible:ring-*` replacement
// ✅ Every icon-only button needs an aria-label
<button aria-label="Close menu" className="... focus-visible:ring-2 focus-visible:ring-sky-500">
  <X className="h-5 w-5" aria-hidden="true" />
</button>

// ✅ Error messages linked to inputs via aria-describedby
// ✅ Required fields marked with aria-required="true"
// ✅ Live regions for form success/error states
<div role="alert" aria-live="polite">{statusMessage}</div>

// ✅ Skip-to-main link (in root layout, first focusable element)
<a href="#main-content"
  className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4
    focus:z-50 focus:rounded focus:bg-sky-600 focus:px-4 focus:py-2 focus:text-white">
  Skip to main content
</a>
```

### Motion & Reduced Motion

```tsx
// Always use Tailwind's motion-reduce: variant
className = "animate-fade-up motion-reduce:animate-none";
className = "transition-transform motion-reduce:transition-none";
```

### Semantic HTML (Never Skip)

```tsx
// ✅ Landmarks
<header>    // site header
<nav>       // navigation (one per landmark region)
<main id="main-content">  // main content area
<footer>    // site footer
<aside>     // sidebar/complementary
<article>   // self-contained content (blog posts, portfolio items)
<section aria-labelledby="section-heading-id">  // named sections

// ✅ Heading hierarchy — only ONE h1 per page
// Don't skip levels: h1 → h2 → h3 (never h1 → h3)

// ✅ Lists for navigation and grouped items
<ul role="list"> ... </ul>  // role="list" needed if list-style removed via CSS
```

### Pre-Deployment Accessibility Checklist

```bash
# Install axe browser extension or run:
npx axe-cli https://webnexdesigns.com --tags wcag2a,wcag2aa,wcag21aa,wcag22aa

# Targets:
# Zero critical violations
# Zero serious violations
# Review moderate + minor
```

---

## 8. Image & Media Rules

### Required for Every Image

```tsx
<Image
  src={src}
  alt={alt} // REQUIRED — never empty on content images
  width={width} // REQUIRED — prevents CLS
  height={height} // REQUIRED — prevents CLS
  className="..."
  // priority={true}       // ONLY on the LCP element (hero image, first screen)
  // sizes="(max-width: 768px) 100vw, 50vw"  // for responsive images
/>
```

### Alt Text Standards

```tsx
// Portfolio images — describe the actual work
alt =
  "Custom Shopify storefront for London-based luxury skincare brand Lumière";
alt =
  "Local SEO dashboard showing 43% organic traffic increase for Baltimore restaurant chain";

// Team photos
alt = "Wali Hassan, Founder of Webnex Designs, working on a client brief";

// Decorative graphics, backgrounds, icons
alt = ""; // + aria-hidden="true"

// Logo
alt = "Webnex Designs";

// ❌ Never:
alt = "image";
alt = "photo";
alt = "portfolio1";
alt = ""; // on a meaningful content image
```

### Image Format Rules

- Hero backgrounds: use `next/image` with `priority` + `fill` + `sizes`
- Portfolio screenshots: use WebP, serve at 2x max
- Team photos: square crop preferred, `aspect-square object-cover`
- Open Graph images: 1200×630px, stored at `/public/og/` as static files

### SVG Rules

- Icons: use `lucide-react` named imports only — never `import * as Icons`
- Custom SVGs (logo, illustrations): import from `/public/` as static assets
- Inline SVGs: add `aria-hidden="true"` if decorative, `role="img" aria-label="..."` if semantic

---

## 9. Tailwind v4 Usage Notes

> Tailwind v4 (used in this project) differs significantly from v3. Agents must know these.

### What Changed in v4

| v3                                     | v4 Equivalent                                                        |
| -------------------------------------- | -------------------------------------------------------------------- |
| `tailwind.config.ts` extend.colors     | `@theme` block in `globals.css`                                      |
| `tailwind.config.ts` extend.fontFamily | `--font-*` in `@theme`                                               |
| `@apply` in component files            | Prefer Tailwind classes directly; use `@apply` only in `globals.css` |
| JIT (always on in v4)                  | No change needed                                                     |
| `bg-opacity-*`, `text-opacity-*`       | Use `/` modifier: `bg-sky-500/80`                                    |
| `ring-offset-*`                        | `ring-offset-*` still works                                          |
| Dark mode class                        | Configured in `@theme` — check `globals.css`                         |

### v4-Specific Patterns

```css
/* globals.css — v4 utilities */

/* Custom utility using CSS layer */
@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
  .text-pretty {
    text-wrap: pretty;
  }
}

/* Component-scoped custom styles — only when Tailwind can't express it */
@layer components {
  .prose-skyhigh {
    @apply prose prose-neutral max-w-none;
    @apply prose-headings:font-display prose-headings:font-bold;
    @apply prose-a:text-sky-600 prose-a:no-underline hover:prose-a:underline;
  }
}
```

```tsx
// ✅ v4: opacity via slash modifier
<div className="bg-sky-500/10 text-sky-700">   // 10% opacity background

// ✅ v4: arbitrary values still work
<div className="mt-[72px] grid-cols-[1fr_2fr_1fr]">

// ✅ v4: container queries (if enabled)
<div className="@container">
  <div className="@lg:grid-cols-2">

// ✅ v4: logical properties
<div className="ms-auto pe-6">  // margin-inline-start, padding-inline-end
```

### What NOT to Do in v4

```tsx
// ❌ Don't use v3 plugin syntax in tailwind.config.ts for tokens
// All tokens now live in globals.css @theme

// ❌ Don't mix bg-opacity-* (deprecated)
<div className="bg-sky-500 bg-opacity-10">  // ❌
<div className="bg-sky-500/10">             // ✅

// ❌ Don't use @apply in component .tsx files
// Use Tailwind classes directly — @apply is for globals.css only
```

---

## 10. Cursor Rule Sources

> Where to get and how to evaluate external `.mdc` rule files for this project.

### Already Built (`.cursor/rules/`)

| File                        | Covers                                               | Scope                                |
| --------------------------- | ---------------------------------------------------- | ------------------------------------ |
| `nextjs.mdc`                | Server/client components, page structure, API routes | `app/**`, `components/**`            |
| `seo.mdc`                   | Metadata, JSON-LD, robots.txt, sitemap               | SEO files                            |
| `payload-cms.mdc`           | Collections, globals, queries, ISR                   | Payload files                        |
| `analytics-performance.mdc` | GA4 setup, custom events, Core Web Vitals            | `lib/analytics.ts`, `app/layout.tsx` |
| `design-system.mdc`         | Brand tokens, Tailwind v4, component classes         | `components/**`, `app/**/*.tsx`      |
| `accessibility.mdc`         | WCAG 2.2 AA enforcement                              | `components/**`, `app/**/*.tsx`      |
| `copy-messaging.mdc`        | Content rules, CTA copy, testimonial structure       | `components/**`, `content/**`        |

### Rules to Add When Features Are Built

| When                   | Rule File                     | Source Repo                                                                        |
| ---------------------- | ----------------------------- | ---------------------------------------------------------------------------------- |
| Rate limiting added    | `upstash-redis.mdc`           | [awesome-cursorrules redis rule](https://github.com/PatrickJS/awesome-cursorrules) |
| Error monitoring added | `sentry.mdc`                  | [cursor.directory Sentry](https://cursor.directory)                                |
| Blog content expanded  | `content-markdown.mdc`        | Write from Payload Lexical docs                                                    |
| CRO work starts        | `conversion-optimization.mdc` | Write from CRO best practices                                                      |
| Form library added     | `react-hook-form.mdc`         | awesome-cursorrules                                                                |

### Converting Old `.cursorrules` Format to `.mdc`

Old `.cursorrules` files (flat format, no frontmatter) need converting before use in Cursor's Agent mode. The agent ignores legacy `.cursorrules` in favour of `.mdc`.

```bash
# Check if a file is legacy format (no --- frontmatter)
head -3 .cursorrules

# Add frontmatter to convert:
```

```
---
description: [what this rule does — Cursor uses this for auto-attach decisions]
globs: ["**/*.tsx", "**/*.ts"]   # which files trigger this rule
alwaysApply: false               # true = injected into every prompt (costly)
---

[rest of rule content]
```

**Tips from the awesome-cursorrules community:**

- Keep each `.mdc` under 80 lines — longer rules lose effectiveness in the context window.
- Code examples beat prose instructions 10-to-1.
- One concern per file — `seo.mdc` for SEO, `design-system.mdc` for design. Never merge unrelated concerns.
- Use `globs` not `alwaysApply: true` unless the rule genuinely applies everywhere.
- Test rules by opening a relevant file in Cursor and checking the Rules panel — confirm the right rules attached.
