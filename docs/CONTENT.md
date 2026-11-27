# CONTENT.md — webnexdesigns.com

> Guide for anyone editing content in the Payload CMS admin panel (`/admin`).
> This is NOT for developers — it's for the client, content manager, or anyone
> who logs into `/admin` to create or update site content.
>
> For technical patterns, see `SKILLS.md` and `ARCHITECTURE.md`.

---

## Logging In

Go to: `https://webnexdesigns.com/admin`
Use the email and password created during initial setup.
If you're locked out, ask the developer to reset your account via the Payload CLI.

---

## The Golden Rules (Read These First)

1. **Always set status to `Published` when ready.** Drafts never appear on the live site, no matter how complete they look.
2. **Never leave `seoDescription` blank.** It's what appears in Google search results under your page title. Every content item that goes live needs one.
3. **Every image must have alt text.** The `alt` field is required and exists for a reason — it helps Google understand your images and is legally required for accessibility.
4. **Use the `slug` field carefully.** Once a page is live and indexed by Google, changing the slug breaks the URL and loses all SEO value for that page. If you must change it, tell the developer so they can set up a redirect.

---

## Collections Overview

| Collection       | What It Powers                                      | Lives At                       |
| ---------------- | --------------------------------------------------- | ------------------------------ |
| **Posts**        | Blog articles                                       | `/blog/[slug]`                 |
| **Portfolio**    | Case studies / project pages                        | `/portfolio/[slug]`            |
| **Services**     | Service detail pages                                | `/services/[slug]`             |
| **Testimonials** | Review quotes on homepage + service pages           | (component, no dedicated page) |
| **Team Members** | About page team section                             | `/about`                       |
| **Media**        | All uploaded images (used by all other collections) | (library)                      |

---

## Writing a Portfolio Case Study

Portfolio entries are the most important content on the site. Follow this structure exactly.

### Required Fields

**Title**
The project name or client name. This becomes the page `<h1>` and the browser tab title.

```
✅ "Lumière Skincare — eCommerce Redesign"
✅ "Baltimore Restaurant Group — Local SEO Campaign"
❌ "Project 3"
❌ "New client website"
```

**Slug**
Auto-generated from the title. Only edit if the auto-generated version is ugly.
Once live and indexed, do NOT change this without telling the developer.

```
✅ lumiere-skincare-ecommerce-redesign
❌ project-3
❌ new-client-website-2024-final-v2
```

**Client** _(optional but strongly recommended)_
The client's company name. Used in schema markup and makes the case study credible.

**Excerpt**
2–3 sentences. Appears in portfolio grid cards and in Google search snippets.
Lead with the outcome, not the features.

```
✅ "Rebuilt Lumière's Shopify store with a conversion-optimised design.
    Organic traffic increased 43% within 6 months. Checkout abandonment dropped by 18%."

❌ "We built a new website for this client using modern technologies and best practices."
```

**Main Image**
The hero image for the case study. Appears in grid cards and at the top of the page.

- Minimum size: 1200 × 800px
- Format: JPG or WebP
- Show the actual work (screenshot, mockup, or photo of the deliverable)
- **Alt text is required** — describe what's in the image:
  ```
  ✅ "Lumière Skincare homepage redesign showing product hero and mobile navigation"
  ❌ "portfolio image"
  ❌ ""
  ```

**Body** _(rich text)_
The full case study. Use this structure — agents and editors both follow it:

```
## The Challenge
What was the client's problem before working with Webnex?
Include: what wasn't working, what they'd already tried, why it mattered.

## Our Approach
What specifically did Webnex build or change, and why?
Include 2–3 specific decisions or techniques used.
Mention technologies where relevant (Next.js, Payload CMS, Shopify, etc.)

## The Results
Measurable outcomes. Numbers are mandatory.
- Organic traffic: +43% in 6 months
- Conversion rate: 2.1% → 4.8%
- Monthly enquiries: 12 → 31

## What [Client Name] Said
> "Exact quote from the client — full sentence, specific to the project."
> — Jane Smith, Marketing Director, Lumière Skincare
```

**Results** _(plain text field — separate from body)_
A short summary of the key metric(s). Used in Google schema markup and in summary cards.

```
✅ "43% increase in organic traffic and 2x enquiries within 6 months"
❌ "Great results"
```

**SEO Description** _(120–160 characters)_
What appears under the page title in Google search results.
Formula: outcome + service + CTA.

```
✅ "Webnex Designs rebuilt Lumière's Shopify store, increasing organic traffic 43%
    in 6 months. See the full case study and results."
```

**Status**

- `Draft` — not visible on live site
- `Published` — live on the site and indexable by Google

**Published At**
Set to the date the work was completed or the case study was published.
Used in schema markup and for ordering in the portfolio grid.

---

## Writing a Blog Post

### Required Fields

**Title**
Clear, keyword-informed, specific. Aim for 50–65 characters.

```
✅ "How to Choose a Web Design Agency in 2026 (Without Getting Burned)"
✅ "What Does a Website Redesign Cost? A Realistic Breakdown"
❌ "Our thoughts on web design"
❌ "Blog post #4"
```

**SEO Description** _(120–160 characters)_

```
✅ "Comparing web design agencies? Here's what to look for, what to avoid,
    and what questions to ask before you sign anything."
```

**Body**
Use headings (H2, H3) to break up the article. Google reads these.
Include at least one internal link to a relevant service page.
End with a CTA paragraph pointing the reader to take an action.

**Published At**
Set to the intended publish date. Appears in Google search results and in Article schema.

---

## Adding a Testimonial

Testimonials with full names and specific outcomes convert far better than anonymous ones.

### Required Fields

| Field        | Rule                                                                     |
| ------------ | ------------------------------------------------------------------------ |
| Quote        | Specific to a project or outcome. Not just "great to work with!"         |
| Name         | **Full name required.** Not "Jane D." — "Jane Smith"                     |
| Title        | Job title — "Marketing Director", "Owner", "CEO"                         |
| Company      | Company name — shown publicly                                            |
| Rating       | 1–5 stars                                                                |
| Project Type | E.g. "eCommerce Redesign", "SEO Campaign" — helps match to service pages |

---

## Uploading Images

All images go through the **Media** collection. Never paste image URLs from external sites.

### Before Uploading

- **Format:** JPG or WebP for photos. PNG for screenshots with text. SVG for logos/icons.
- **Size:** Hero images: 1920 × 1080px minimum. Card images: 800 × 600px minimum.
- **File size:** Compress before uploading. Use [Squoosh](https://squoosh.app) (free, browser-based).
  - JPG/WebP: aim for under 200KB for card images, under 500KB for hero images.
- **File name:** Use descriptive names before uploading.
  ```
  ✅ lumiere-skincare-homepage-redesign.webp
  ❌ IMG_20240312_094521.jpg
  ❌ image (3).png
  ```

### Alt Text (Required for Every Upload)

Describe what's actually in the image. Be specific.

```
✅ "Webnex Designs team reviewing a client website audit in a design meeting"
✅ "Before and after comparison of a restaurant website redesign"
❌ "image"
❌ "photo"
❌ ""
```

---

## Changing a Slug (Important Warning)

Slugs are part of the page URL. If a page is already live:

- `webnexdesigns.com/portfolio/lumiere-skincare` is indexed by Google
- Changing the slug to `lumiere-skincare-shopify` breaks that URL
- Google returns a 404, the page loses all its SEO value, and any links to it break

**If you need to change a slug on a live page:**

1. Talk to the developer first
2. They will set up a redirect from the old URL to the new one
3. Then you can change the slug in Payload

---

## The Status Field — Draft vs Published

| Status      | Visible on site? | Indexed by Google? | Included in sitemap? |
| ----------- | ---------------- | ------------------ | -------------------- |
| `Draft`     | No               | No                 | No                   |
| `Published` | Yes              | Yes                | Yes                  |

Always double-check status before telling someone a page is "live."

---

## Common Mistakes

| Mistake                                                | Why It Matters                                    | Fix                            |
| ------------------------------------------------------ | ------------------------------------------------- | ------------------------------ |
| Blank `seoDescription`                                 | Google writes its own — usually worse than yours  | Fill it in before publishing   |
| Blank `alt` text on images                             | Fails accessibility + Google can't read the image | Describe what's in the image   |
| Using the same `seoDescription` on multiple pages      | Google treats them as duplicate content           | Unique description per page    |
| Publishing with `status: draft`                        | Page won't appear on the site                     | Set to `Published`             |
| Changing a slug on a live page without telling the dev | Breaks the URL, loses SEO                         | Always flag to developer first |
| Uploading a 4MB photo                                  | Slows the page down, hurts Core Web Vitals        | Compress in Squoosh first      |
