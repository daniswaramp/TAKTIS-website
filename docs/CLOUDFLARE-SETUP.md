# Cloudflare Pages, D1 & Access Setup Guide

Follow these steps once in your Cloudflare Dashboard (and local terminal) to take **TAKTIS** (`Divine-Owl/TAKTIS-website`) live with the `/admin` Visual Editor and CRM Leads database.

---

## 1. Connect GitHub to Cloudflare Pages

1. Open **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Select **`Divine-Owl/TAKTIS-website`** and branch **`main`**.
3. Use these build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Under **Environment variables (Production & Preview)**, add:
   - `NODE_VERSION` = `22` *(required for Vite 8 / `vite-react-ssg`)*
   - *(Optional)* `VITE_GA_ID` = your Google Analytics 4 measurement ID

---

## 2. Bind & Migrate Cloudflare D1 (`taktis-contacts`)

1. In **Pages → Settings → Bindings → Add → D1 database**:
   - **Variable name:** `DB`
   - **D1 database:** `taktis-contacts` (ID `7cee9c3a-201a-45e1-a934-f5cfa1fb3c84` in `wrangler.toml`)
2. Run both database migrations from your local machine (or Cloudflare D1 Console):
   ```bash
   npx wrangler login
   npx wrangler d1 execute taktis-contacts --remote --file=migrations/0001_messages.sql
   npx wrangler d1 execute taktis-contacts --remote --file=migrations/0002_pages.sql
   ```
   - `0001_messages.sql` creates the `messages` table for contact form leads.
   - `0002_pages.sql` creates the `pages` table for `/admin` Puck visual layouts.

---

## 3. Add Turnstile & Access Secrets

In **Pages → Settings → Environment variables** (encrypted/secret):
- `TURNSTILE_SECRET` = your Cloudflare Turnstile secret key (matching the public site key in `src/site.config.ts`).
- `REQUIRE_ACCESS` = `true` *(enable this after completing Step 4 below so `PUT`/`DELETE /api/pages` and `GET /api/leads` require Cloudflare Access login)*.

---

## 4. Protect `/admin` with Cloudflare Zero Trust Access (Free Tier)

Cloudflare Zero Trust Access is free for up to 50 users and locks `/admin` behind your Google or one-time-PIN email login with zero auth code.

1. Open **Cloudflare Dashboard → Zero Trust → Access → Applications → Add an application → Self-hosted**.
2. Create an application covering your site domain (`taktis.pages.dev` or your custom domain) with these **paths**:
   - `/admin`
   - `/admin/*`
   - `/api/leads`
   - `/api/pages` *(note: if you want public visitors to read published D1 layouts via `GET /api/pages`, either leave `/api/pages` out of Access and rely on `REQUIRE_ACCESS=true` in `functions/api/pages.ts` which only gates `PUT` & `DELETE`, or create an Access rule specifically for `PUT`/`DELETE`)*
3. Recommended simplest setup:
   - Put Access on `/admin`, `/admin/*`, and `/api/leads`.
   - Set `REQUIRE_ACCESS=true` in Pages environment variables (if you also want `PUT`/`DELETE /api/pages` gated by Access, include `/api/pages` in Access or use Cloudflare WAF custom rule for `PUT`/`DELETE` methods).
4. Under **Policies**, add an **Allow** policy with **Include → Emails** = your email address (and any team members).

---

## 5. Owner Content Checklist (Optional Polish)

Whenever you're ready to fill in remaining placeholders:
- **`src/site.config.ts`**:
  - `url`: update if you connect a custom domain (e.g., `https://taktis.id`)
  - `bookingUrl`: Google Calendar appointment link (`https://...`)
  - `formUrl`: Google Form link (`https://...`)
  - `contactEmail`: official TAKTIS email
- **`src/content.ts` & `src/content.en.ts`**:
  - `about.name` & `about.photo`: founder/team name and photo path
  - Review `plans` price ranges (`Rp 500rb–1,2jt`, `Rp 2,5jt–3,5jt`, `Rp 5,4jt–7,5jt`) and `faq` answers
