# WordPress as the CMS for webnexdesigns.com

The website stays a static Next.js export on cPanel. WordPress, installed on a subdomain (`cms.webnexdesigns.com`), is where content and SEO are edited. When you publish in WordPress, GitHub rebuilds the site with the new content and uploads it to `public_html`. The change is live about 3–5 minutes later.

```
WordPress (cms.webnexdesigns.com) ──publish──▶ GitHub Actions: npm run build ──FTP──▶ public_html (webnexdesigns.com)
          ▲                                                                                   │
          └──────────────── website forms post here; emails sent by WordPress ◀────────────────┘
```

## What WordPress controls

| In WordPress | Where |
| --- | --- |
| SEO title, meta description, social image, canonical, noindex and schema of every page | Pages → (page) → Yoast SEO box |
| FAQs on Home, About Us, Contact Us, Packages and every service page | Pages → (page) → **FAQs** box |
| Blog: list at `/blog/`, articles at `/blog/post-name/` | Posts |
| Privacy Policy, Terms & Conditions, Cookies Policy text | Pages → (page) → editor |
| New simple pages (a landing page, an offer) | Pages → Add New. It appears at the same address on the site |
| Website form emails, plus a saved copy of every submission | Form entries (left menu) |

Still in the code: the rest of each page's text, images, layout and menus.

When WordPress has nothing for something (an empty FAQ box, an empty legal page, no Yoast data), the site falls back to the content written in the code, so nothing breaks.

## One-time setup

### 1. Fix the project folder

1. In the zip you sent, `public` was inside a folder called `webnix`. Next.js needs it at the top level, next to `app`. Move `webnix/public` to `public`.
2. Delete `webnix/out`, `webnix/out.zip` and `webnix/staged_images`. They're build leftovers, and nothing in the code uses `staged_images`.
3. Delete `public/sitemap.xml`. The site now builds its own sitemap, which includes blog posts and the six service pages the old file missed.
4. Copy the changed files over the project, keeping the same folders.
5. Commit and push to GitHub. The `.gitignore` already leaves out `node_modules`, `.next` and `out`.

### 2. Install WordPress on a subdomain

1. cPanel → **Domains** → **Create a new domain**: `cms.webnexdesigns.com`. **Untick** "Share document root" so it gets its own folder outside `public_html`.
2. cPanel → **SSL/TLS Status** → run AutoSSL so the subdomain has HTTPS.
3. cPanel → **Softaculous** (or WordPress Manager) → install WordPress at `https://cms.webnexdesigns.com`.
4. In WordPress, go to **Settings → Reading** and make sure "Discourage search engines" is **not** ticked. If it's ticked, Yoast marks every page noindex and the live site copies that. WordPress itself is still kept out of Google: the plugin redirects its public pages to the real site.

### 3. Plugins

Install from **Plugins → Add New**:

- **Yoast SEO**
- **Secure Custom Fields** (free, by WordPress.org). It adds the FAQ boxes.
- **WP Mail SMTP**. Connect it to your `info@` mailbox with the same SMTP details as the old `.env.local` (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`), then send a test email.

Then **Plugins → Add New → Upload Plugin** and choose `webnex-headless.zip`. Activate it.

Open **Settings → Webnex Headless** and click **Import website content**. This:

- creates a WordPress page for every page of the site, at the same address (Home, About Us, Services → SEO, and so on)
- fills each page's Yoast SEO title and description with the current ones
- fills the FAQs with the current ones
- copies the Privacy, Terms and Cookies text
- sets the homepage and the Blog page
- sets permalinks to `/blog/%postname%/` so post addresses match the site
- moves WordPress's sample page and "Hello world!" post to the trash

Running the import again is safe. Pages you already have are kept.

The setup checklist on that screen shows what's still missing.

### 4. GitHub token (automatic rebuilds)

1. GitHub → your avatar → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. **Repository access**: only `webnex-headless`. **Permissions → Repository → Contents: Read and write**. Choose an expiry date (for example, 1 year) and set yourself a reminder to renew it.
3. In WordPress (**Settings → Webnex Headless**), enter the repository `safeerahmed100/webnex-headless` and paste the token. Save.

### 5. GitHub Actions (build and upload)

1. cPanel → **FTP Accounts** → create `deploy@webnexdesigns.com`, with the **Directory** set to `public_html`.
2. In the GitHub repo, go to **Settings → Secrets and variables → Actions**.
   - **Secrets** tab:
     - `FTP_SERVER`: `ftp.webnexdesigns.com`, or your server's hostname
     - `FTP_USERNAME`: `deploy@webnexdesigns.com`
     - `FTP_PASSWORD`
   - **Variables** tab:
     - `WORDPRESS_URL`: `https://cms.webnexdesigns.com`
     - `RECAPTCHA_SITE_KEY`: the `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` from your `.env.local`, if you use reCAPTCHA
3. Optional: put the reCAPTCHA **secret** key (`RECAPTCHA_SECRET_KEY`) in **Settings → Webnex Headless**. With it set, WordPress rejects spam form submissions.
4. Go to the **Actions** tab → **Build and deploy website** → **Run workflow**. The first run uploads the whole site (about 190 MB), so it takes a while. Later runs only upload changed files.

Only a few things can need different settings, as Actions variables:

| Variable | When to set it |
| --- | --- |
| `FTP_SERVER_DIR` | Set it to `public_html/` if you log in with the main cPanel account instead of an FTP account limited to `public_html`. |
| `FTP_PROTOCOL` | Set it to `ftp` if FTPS fails to connect. |

### 6. Check it works

1. Edit a FAQ on Pages → SEO and click **Update**. In GitHub → Actions, a run starts, and a few minutes later the FAQ is live.
2. Submit the contact form on the site. You should get the email, and the submission appears under **Form entries**.
3. View the page source of any page. The `<title>` and description come from Yoast.

## Day-to-day

| To… | Do this |
| --- | --- |
| Change a page's Google title, description or share image | Edit the page → Yoast SEO box → **Update** |
| Change FAQs | Edit the page → **FAQs** box → **Update**. Leave the box empty to use the built-in FAQs. |
| Write a blog post | Posts → Add New. Set a featured image, a category and the Yoast fields, then **Publish**. |
| Hide a page from Google | Yoast SEO box → Advanced → "Allow search engines to show this page" → No. It also leaves the sitemap. |
| Add a simple page | Pages → Add New → Publish. It appears at the same address, e.g. `/black-friday/`. |
| Apply changes that aren't a page or post (Yoast settings, categories, renamed images) | Click **Rebuild site** in the top admin bar |
| See form submissions | **Form entries**. Each one shows whether its email was sent. |

Drafts don't appear on the website. WordPress's Preview button shows the text in a plain WordPress theme, not the site design.

## Troubleshooting

- **A GitHub run failed with "Could not load …/wp-json/…"**: WordPress was down, or something blocked the REST API. Check that `https://cms.webnexdesigns.com/wp-json/` opens in a browser. Security plugins (Wordfence, Solid Security) and Imunify360 can block the REST API or GitHub's servers. Allow `/wp-json/`. Permalinks must not be set to "Plain". If `/wp-json/` shows "Not Found", go to **Settings → Permalinks** and click **Save Changes** once, which rewrites the server rules. When the build fails, nothing is uploaded and the live site stays as it was.
- **"Rebuild failed" in WordPress**: the message says why. 401 means the token is wrong or expired. 403 means it's missing *Contents: Read and write*. 404 means the repository name is wrong.
- **The FTP step fails**: check the three FTP secrets. Try `FTP_PROTOCOL` = `ftp`. Check `FTP_SERVER_DIR`.
- **Form emails don't arrive**: send a test from WP Mail SMTP. The submission is still saved under **Form entries**.
- **A change isn't live yet**: check the Actions tab. Each run takes about 3–5 minutes, and runs queue one after another.

## For developers

- `lib/wordpress.js`: fetches WordPress at build time, maps Yoast data to Next.js metadata and rewrites CMS links to the site address. If `NEXT_PUBLIC_WORDPRESS_URL` is empty, everything falls back to the content in the code. If WordPress can't be reached, the build fails on purpose.
- `lib/forms.js`: form endpoints (WordPress, or the old `app/api` routes when `NEXT_PUBLIC_WORDPRESS_URL` is empty, for local dev).
- `lib/site-routes.js`: code pages, used by the sitemap and the catch-all route. **Add new code pages here.**
- `app/blog`, `app/[...slug]` (extra WordPress pages), `app/sitemap.js`.
- Each page's `generateMetadata()` calls `getSeoMetadata(PAGE_PATH, fallbackMetadata)`, and FAQ components take `items` from `getFaqs(PAGE_PATH)`.
- `components/shared/client-layout.jsx`: the page now renders under the preloader, so its text is in the static HTML. It used to render only after the 2.5-second intro, so search engines saw an almost empty page.
- `wordpress/webnex-headless/`: the WordPress plugin. `seed-content.json` holds the content the importer copies.
- `.github/workflows/deploy.yml`: build and FTP deploy.

Local development against WordPress: put `NEXT_PUBLIC_WORDPRESS_URL=https://cms.webnexdesigns.com` in `.env.local`. Restart `npm run dev` to see new WordPress content.
