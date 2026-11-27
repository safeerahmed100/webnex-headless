# ENV.md — webnexdesigns.com

> Plain-English reference for every environment variable the project needs.
> Keep this in sync with `lib/schema/env.ts` (Zod validation), when it exists, and `ARCHITECTURE.md`.
>
> ⚠️ Never commit `.env` or `.env.local` to git. Use `.env.example` with blank values only.

---

## Quick Setup Checklist

New environment (local dev, staging, or production) needs all **Required** vars before the app starts.

```bash
# Copy the example file and fill in values
cp .env.example .env.local

# Generate secure random strings where needed
openssl rand -base64 32    # use for PAYLOAD_SECRET and PAYLOAD_REVALIDATE_SECRET
```

---

## Current stack — SMTP & forms (today’s repo)

The live app uses **nodemailer** and **SMTP**-style variables in API routes such as `app/api/send-email/route.js`, `send-contact-email`, `send-logo-email`, `send-website-email`, `send-package-inquiry`. Align `.env.local` with whatever your host provides.

| Variable                         | Required           | Description                                             |
| -------------------------------- | ------------------ | ------------------------------------------------------- |
| `SMTP_HOST`                      | For mail routes    | SMTP server hostname                                    |
| `SMTP_PORT`                      | For mail routes    | Port (often 465 or 587)                                 |
| `SMTP_SECURE`                    | For mail routes    | `"true"` or `"false"` — TLS                             |
| `SMTP_USER`                      | For mail routes    | Auth user (often the mailbox address)                   |
| `SMTP_PASSWORD`                  | For mail routes    | SMTP password or app password                           |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | If using reCAPTCHA | Public site key (see `components/shared/providers.jsx`) |

---

## Variables Reference

### Core App

| Variable                 | Required    | Description                                                               | Format / Where to Get It                                             |
| ------------------------ | ----------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `NEXT_PUBLIC_SERVER_URL` | ✅ Required | Full URL of this deployment — used by Payload for internal links and CORS | `http://localhost:3000` (local) · `https://webnexdesigns.com` (prod) |
| `NODE_ENV`               | Auto-set    | Set by Next.js/Vercel automatically                                       | `development` · `production` · `test`                                |

---

### Payload CMS

| Variable                    | Required    | Description                                                                                           | Format / Where to Get It                                                                       |
| --------------------------- | ----------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `PAYLOAD_SECRET`            | ✅ Required | Signs Payload auth tokens and sessions. If changed, all logged-in sessions are invalidated.           | 32+ char random string. Generate: `openssl rand -base64 32`                                    |
| `PAYLOAD_REVALIDATE_SECRET` | ✅ Required | Shared secret between Payload's `afterChange` hooks and `/api/revalidate`. Must match in both places. | Any random string. Generate: `openssl rand -base64 24`                                         |
| `DATABASE_URI`              | ✅ Required | PostgreSQL connection string for Payload's data store.                                                | `postgresql://user:password@host:5432/dbname` · Get from your VPS or Vercel Postgres dashboard |

---

### Email — Resend

| Variable                  | Required                   | Description                                                                                        | Format / Where to Get It                                                 |
| ------------------------- | -------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `RESEND_API_KEY`          | ✅ Required (contact form) | API key for sending transactional email via Resend. Without this, the contact form POST will fail. | `re_xxxxxxxxxxxx` · Get from [resend.com](https://resend.com) → API Keys |
| `CONTACT_FORM_TO_EMAIL`   | ✅ Required (contact form) | The inbox that receives contact form submissions.                                                  | `hello@webnexdesigns.com` or any monitored inbox                         |
| `CONTACT_FORM_FROM_EMAIL` | Optional                   | The `From:` address on contact form emails. Must be a verified Resend sender domain.               | `noreply@webnexdesigns.com` · Default: Resend's shared domain if not set |

---

### Analytics

| Variable                        | Required | Description                                                                                                                   | Format / Where to Get It                          |
| ------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional | GA4 measurement ID. If unset, `app/layout.js` defaults to **`G-SC1X2ZN25X`**. Set in Vercel to override without code changes. | `G-XXXXXXXXXX` · GA4 → Admin → Data Streams → Web |

---

### Media Storage (When Added)

> These are not active yet. Add when `@payloadcms/storage-vercel-blob` is wired up.
> See `ARCHITECTURE.md` Planned section and update Current Stack when done.

| Variable                | Required               | Description                                                                                                      | Format / Where to Get It                                                        |
| ----------------------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `BLOB_READ_WRITE_TOKEN` | When using Vercel Blob | Auth token for Vercel Blob Storage (media uploads). Required on Vercel — local disk not available on serverless. | Auto-generated when you add Vercel Blob to your project in the Vercel dashboard |

---

### Planned / Future Variables

> Not needed yet. Document here when the service is added. Move to the relevant section above
> and update `lib/schema/env.ts` and `ARCHITECTURE.md` at the same time.

| Variable                                    | Service              | When Needed                                    |
| ------------------------------------------- | -------------------- | ---------------------------------------------- |
| `UPSTASH_REDIS_REST_URL`                    | Upstash Redis        | When rate limiting on `/api/contact` is added  |
| `UPSTASH_REDIS_REST_TOKEN`                  | Upstash Redis        | Same as above                                  |
| `SENTRY_DSN`                                | Sentry               | When error monitoring is wired up              |
| `NEXT_PUBLIC_SENTRY_DSN`                    | Sentry               | Client-side Sentry (same value, public prefix) |
| `CLOUDFLARE_TURNSTILE_SECRET`               | Cloudflare Turnstile | When bot protection on contact form is added   |
| `NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY` | Cloudflare Turnstile | Public key for Turnstile widget                |

---

## `.env.example` — What to Commit to Git

```bash
# .env.example — commit this file, never .env or .env.local

# ─── Current app — SMTP (nodemailer) ────────────
SMTP_HOST=
SMTP_PORT=
SMTP_SECURE=
SMTP_USER=
SMTP_PASSWORD=
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=

# ─── Core ───────────────────────────────────────
NEXT_PUBLIC_SERVER_URL=http://localhost:3000

# ─── Payload CMS ────────────────────────────────
PAYLOAD_SECRET=
PAYLOAD_REVALIDATE_SECRET=
DATABASE_URI=

# ─── Email (Resend) ──────────────────────────────
RESEND_API_KEY=
CONTACT_FORM_TO_EMAIL=
CONTACT_FORM_FROM_EMAIL=

# ─── Analytics ───────────────────────────────────
NEXT_PUBLIC_GA_MEASUREMENT_ID=

# ─── Media Storage (add when using Vercel Blob) ──
# BLOB_READ_WRITE_TOKEN=

# ─── Planned — uncomment when service is added ───
# UPSTASH_REDIS_REST_URL=
# UPSTASH_REDIS_REST_TOKEN=
# SENTRY_DSN=
# NEXT_PUBLIC_SENTRY_DSN=
```

---

## Zod Validation — Keep In Sync

When `lib/schema/env.ts` is added, validate all required vars there. Until then, document vars here and in root `.env.example`. When adding a new var, add it here **and** in the Zod schema once it exists.

```ts
// lib/schema/env.ts
import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_SERVER_URL: z.string().url(),
  PAYLOAD_SECRET: z.string().min(32),
  PAYLOAD_REVALIDATE_SECRET: z.string().min(16),
  DATABASE_URI: z.string().startsWith("postgresql://"),
  RESEND_API_KEY: z.string().startsWith("re_"),
  CONTACT_FORM_TO_EMAIL: z.string().email(),
  CONTACT_FORM_FROM_EMAIL: z.string().email().optional(),
  NEXT_PUBLIC_GA_MEASUREMENT_ID: z.string().startsWith("G-").optional(),
  BLOB_READ_WRITE_TOKEN: z.string().optional(),
});

export const env = envSchema.parse(process.env);
```

If `env.ts` throws at startup, a required variable is missing or malformed.
Check the error message — it will name the failing field.

---

## Vercel Dashboard Setup

On Vercel, set all production vars under: **Project → Settings → Environment Variables**

Set each var for the correct environment(s):

- `Production` only: `PAYLOAD_SECRET`, `DATABASE_URI`, `RESEND_API_KEY`, `BLOB_READ_WRITE_TOKEN`
- `Production + Preview`: `NEXT_PUBLIC_SERVER_URL`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`
- `All environments`: `PAYLOAD_REVALIDATE_SECRET`, `CONTACT_FORM_TO_EMAIL`

> Preview deployments on Vercel should point to a **staging database**, not production.
> Create a separate `DATABASE_URI` value scoped to Preview environments.
