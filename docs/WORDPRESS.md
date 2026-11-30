# WordPress as the CMS for webnexdesigns.com

The website stays a static Next.js export on the hosting. WordPress, on `crm.webnexdesigns.com`, is where every word, link, image, heading level and SEO setting is edited. When you save in WordPress, GitHub rebuilds the site with the new content and publishes it **through WordPress** into `public_html/webnexdesigns` (no FTP). The change is live about 3–5 minutes after your last save.

```
WordPress (crm.webnexdesigns.com) ──save──▶ GitHub Actions: npm run build ──changed files──▶ WordPress unpacks into public_html/webnexdesigns
          ▲                                                                                              │
          └──────────────────── website forms post here; emails sent by WordPress ◀───────────────────────┘
```

## What WordPress controls

| In WordPress | Where |
| --- | --- |
| Every text, button label, link, image and alt text on every page, top to bottom | Pages → (page) → **Page content** box, one tab per section |
| Heading levels (H1–H6, or "not a heading") for SEO, without changing the look | The **Heading level (SEO)** field above each heading |
| Lists: features, steps, stats, testimonials, team, logos… (edit, reorder, add, remove) | The list fields inside each tab |
| Header menu, footer, phone/WhatsApp/email buttons, pop-ups, cookie notice | Pages → **Site-wide content (header, footer, pop-ups)** |
| Packages and prices (used on every pricing section), portfolio websites and apps | Site-wide content → **Packages & prices**, **Portfolio** tabs |
| Google Tag Manager ID (or remove it), Google Analytics 4 | Site-wide content → **Tracking** tab |
| SEO title, meta description, social image, canonical, noindex, schema | Pages → (page) → Yoast SEO box |
| FAQs | Pages → (page) → **FAQs** box |
| Blog | Posts |
| Privacy, Terms and Cookies text | Pages → (page) → editor |
| New simple pages | Pages → Add New. It appears at the same address on the site |
| Who receives each form, and every word of the form emails | **Form entries → Email texts** |
| Every form submission | **Form entries** |

An empty field always keeps the original text, so nothing can blank the site.

Still in the code: layout, colours, animations and icons. New sections or new page designs are added by a developer; their fields then appear in WordPress automatically after the next publish.

## One-time setup (already done unless noted)

1. **Plugins**: Yoast SEO, Secure Custom Fields, WP Mail SMTP, and **Webnex Headless** (upload `webnex-headless.zip` from Plugins → Add New → Upload Plugin; uploading a newer zip replaces the old one).
2. **Settings → Webnex Headless**:
   - **Website folder**: the folder of the live site, e.g. `/home/…/public_html/webnexdesigns`. Click a suggestion if one is shown.
   - Copy the **Deploy key**.
   - GitHub repository and token (for automatic rebuilds).
3. **GitHub → Settings → Secrets and variables → Actions**:
   - Secret `WEBNEX_DEPLOY_KEY`: the deploy key from step 2. With it set, publishing goes through WordPress and the FTP secrets are no longer used (you can delete them).
   - Variable `WORDPRESS_URL`: `https://crm.webnexdesigns.com`
4. **Settings → Webnex Headless → Import website content**. It fills every page's **Page content** fields, the **Site-wide content** page, Yoast titles/descriptions and FAQs with what the site shows today. Fields you already changed are kept. If it says pages are left, click **Continue import**.
5. GitHub → **Actions → Build and deploy website → Run workflow** once.

## Day-to-day

| To… | Do this |
| --- | --- |
| Change any text on a page | Pages → the page → **Page content** → the section's tab → edit → **Update** |
| Change a heading level | Same tab → **Heading level (SEO)** above the heading. The box at the top warns if the page has no H1 or more than one |
| Replace an image | Click the image field → choose or upload → **Update**. Fill the alt text field next to it |
| Add, remove or reorder list items | Use **Add item**, the minus icon, or drag the row number |
| Change the menu, footer, phone numbers or pop-ups | Pages → **Site-wide content** |
| Change a price | Site-wide content → **Packages & prices** (it updates every pricing section on the site) |
| Change or remove Google Tag Manager | Site-wide content → **Tracking** → new `GTM-…` ID, or type `none` |
| Change who gets form emails, or the email wording | Form entries → **Email texts** (takes effect immediately, no publish) |
| Change SEO title/description | Yoast SEO box on the page |
| Write a blog post | Posts → Add New |

Several edits in a row are fine: saves within 20 seconds are grouped, and one more build always runs after the last save.

## Troubleshooting

- **A run failed with "Could not load …/wp-json/…"**: WordPress was down or the REST API is blocked. Check `https://crm.webnexdesigns.com/wp-json/` opens. Nothing is published when a build fails; the live site stays as it was.
- **"Publish through WordPress" failed with 401**: the `WEBNEX_DEPLOY_KEY` secret doesn't match the key in Settings → Webnex Headless (it changes if you click Regenerate).
- **409**: the website folder isn't set or isn't writable. Fix it in Settings → Webnex Headless.
- **A page has no "Page content" box**: the site hasn't been published with this version yet, or the page's address doesn't match the website's. Run the workflow once, then reload the editor.
- **Form emails don't arrive**: send a test from WP Mail SMTP. Submissions are still saved under Form entries.

## For developers

See `docs/EDITABLE-CONTENT.md` for how text becomes editable (and how to add new sections). Other parts:

- `lib/wordpress.js`: build-time WordPress fetch. With `NEXT_PUBLIC_WORDPRESS_URL` empty, everything falls back to the content in the code. If WordPress can't be reached, the build fails on purpose.
- `lib/content.js`: the edited values for a page (`webnex_content`) and for the site (`/site-content`).
- `lib/forms.js`, `lib/site-routes.js` (add new code pages here), `app/blog`, `app/[...slug]`, `app/sitemap.js`.
- `scripts/deploy-to-wordpress.mjs`: uploads only changed files to the plugin's `webnex/v1/deploy` endpoints.
- `wordpress/webnex-headless/`: the plugin (`includes/content.php` = page content fields, `deploy.php` = publishing, `form-texts.php` = email texts).

Local development against WordPress: put `NEXT_PUBLIC_WORDPRESS_URL=https://crm.webnexdesigns.com` in `.env.local` and restart `npm run dev`.
