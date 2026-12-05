# TAKTIS Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a Bahasa-only, pre-rendered React page for TAKTIS (services, plans, anonymous case study, About, and three ways to get in touch) on Cloudflare Pages, as a PR on a new branch.

**Architecture:** Vite + React + TypeScript single page, pre-rendered to static HTML at build. All copy lives in one `src/content.ts`. Contact is three outbound links: WhatsApp (always shown), a Google Calendar booking page and a Google Form (each shown only when its URL is set in `src/site.config.ts`). No database and no server code in v1.

**Tech Stack:** React 18, Vite, TypeScript, Tailwind CSS, Vitest + React Testing Library, `vite-react-ssg` (single-page mode, pre-render), `@fontsource/*` (self-hosted fonts), Cloudflare Pages + Wrangler.

**Spec:** `docs/superpowers/specs/2026-12-05-taktis-website-design.md`

## Global Constraints

- All visible copy is Bahasa Indonesia (`lang="id"`). No language toggle.
- Free tier only. Site URL is `https://taktis.pages.dev` until a domain is bought; URL and contact values live only in `src/site.config.ts`.
- Brand tokens: Deep Navy `#0C2C49`, Navy `#133C61`, Logo Teal `#1C737F`, Accent Teal `#0D9488`, Bright Teal `#14B8A6`, Canvas `#F8FAFC`, White `#FFFFFF`, Slate Tint `#F1F5F9`, Border `#CBD5E1`, Body `#475569`. Radii 24/18/12 px. Background is the glyph SVG, no grid.
- Fonts by role: Plus Jakarta Sans 800 (H1, H2) and 700 (H3); Inter 700 (hero CTAs), 600 (buttons, FAQ questions), 500 (lede, nav), 400 (body); JetBrains Mono 700 (module codes), 600 (eyebrows, labels), 400 (micro text).
- Header logo `assets/logos/Logo+Title.svg`; footer logo `assets/logos/Logo+Title+Tagline.svg` with no extra tagline text.
- Confidentiality: the confidential client's name, and the words PPIC, SAP, slab, GRP, must not appear in `src/`, `public/`, `assets/`, `index.html`, `supabase/`, `dist/`, any alt text, filename, meta tag, commit message or PR text. No invented numbers, testimonials or client logos.
- Prices shown as ranges: Starter Rp 500rb–1,2jt · UMKM Bertumbuh Rp 2,5jt–3,5jt · Full Custom Rp 5,4jt–7,5jt · Retainer Rp 400rb/bln.
- WhatsApp number: `6287870851641` (from 087870851641).
- No secrets exist in v1. `.env*` and `.dev.vars` stay gitignored in case any are added later.
- Contact URLs (`bookingUrl`, `formUrl`) are owner-supplied and default to `null`; a `null` or non-`https` URL renders nothing.
- Working folder: `C:\Users\Safitri\Documents\__TAKTIS\03. Website`. Branch `feat/react-site`; `main` is never pushed to.

## Review Focus

1. `bookingUrl` and `formUrl` unset: the Contact section shows only WhatsApp, with no empty or broken buttons.
2. A malformed, `http:` or `javascript:` URL in `site.config.ts` is never rendered as a link; every external link opens in a new tab with `rel="noopener noreferrer"`.
3. WhatsApp number written as `0878…`, `+62 878…` or with spaces and dashes in config: the link always uses digits starting `62`.
4. JavaScript off or crawler: the pre-rendered HTML contains the section text, and the WhatsApp link still works.
5. Confidential terms leaking through anything built (alt text, meta, JSON-LD, filenames, history of this branch).
6. Keyboard-only use and `prefers-reduced-motion`: FAQ, drawer, form and consent banner are all operable and motion is off.

---

### Task 1: Repository, branch and scaffold

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `tailwind.config.ts`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/site.config.ts`, `.gitignore`, `scripts/check-confidential.mjs`, `scripts/check-confidential.test.mjs`
- Delete (from this branch): old `index.html`, `taktis_blueprint_preview.html`, `components/`, `Design.md`, `MILESTONES.md`
- Keep: `assets/`, `supabase/`

**Interfaces:**
- Produces: `site` in `src/site.config.ts`: `{ name: 'TAKTIS'; url: string; whatsapp: string; bookingUrl: string | null; formUrl: string | null; contactEmail: string | null; locale: 'id-ID' }`. `scripts/check-confidential.mjs <dir…>` exits 1 and prints file and line when any scanned file matches a forbidden term, else exits 0.

- [ ] **Step 1: Connect the folder to the repo.** In `03. Website`: `git init`, `git remote add origin https://github.com/Divine-Owl/TAKTIS-website.git`, `git fetch origin main`, `git checkout -b feat/react-site origin/main`. The existing `docs/` folder has no conflicts. Run `git status` and confirm the branch name and that `docs/` is untracked.
- [ ] **Step 2: Write the failing guard test** `scripts/check-confidential.test.mjs` (Node test runner): a temp dir with a file containing a term from a temp terms file makes the script exit 1 and name the file; a clean dir exits 0; the defaults `PPIC`, `SAP`, `slab`, `GRP` are always checked (case-insensitive, whole word for `SAP`); `docs/` is skipped.
- [ ] **Step 3:** Run `node --test scripts/` and confirm FAIL (script missing).
- [ ] **Step 4: Implement `scripts/check-confidential.mjs`.** Terms = the defaults plus one term per line from a gitignored `.confidential-terms` file (the owner puts the client's name there; the name itself is never in the repo). Walk the given directories, skip `node_modules` and `docs`, read text files only.
- [ ] **Step 5:** Run `node --test scripts/` and confirm PASS.
- [ ] **Step 6: Scaffold the app.** `git rm` the old files listed above, create the Vite React TS app, add Tailwind, Vitest, `@testing-library/react`, `jsdom`, `vite-react-ssg`. `package.json` scripts: `dev`, `build` (`vite-react-ssg build`), `test` (`vitest run`), `check:confidential` (`node scripts/check-confidential.mjs src public assets index.html supabase dist`). `.gitignore` includes `.dev.vars`, `.confidential-terms`, `dist`, `node_modules`.
- [ ] **Step 7:** Create `.confidential-terms` locally with the client's name (copy it from the Notion Client Projects entry). Run `npm run check:confidential` against the kept `assets/` and `supabase/`. Fix or delete any file that matches (including SVG text and filenames). Expected: exit 0.
- [ ] **Step 8:** Run `npm run build` and `npm test`. Expected: both succeed on the empty app.
- [ ] **Step 9: Commit** `chore: scaffold React site, remove old prototype and add confidentiality guard`.

### Task 2: Brand tokens, fonts and base styles

**Files:**
- Create: `src/styles/tokens.ts`, `src/styles/index.css`, `src/components/GlyphBackground.tsx`
- Modify: `tailwind.config.ts`, `src/main.tsx`
- Test: `src/styles/tokens.test.ts`

**Interfaces:**
- Produces: `tokens.colors` (keys `deepNavy, navy, logoTeal, accentTeal, brightTeal, canvas, white, slateTint, border, body`), `tokens.radius` (`{ lg: 24, md: 18, sm: 12 }`), consumed by `tailwind.config.ts` so Tailwind class names (`bg-canvas`, `text-deep-navy`, `rounded-g2-lg`) match. `GlyphBackground(): JSX.Element` renders the glyph SVG as a fixed, `aria-hidden` background.

- [ ] **Step 1: Write the failing test** `tokens.test.ts`: every colour equals the hex in Global Constraints; radii are 24/18/12; Tailwind config's `theme.extend.colors` contains the same values.
- [ ] **Step 2:** Run `npx vitest run src/styles` and confirm FAIL.
- [ ] **Step 3: Implement** the tokens file and wire Tailwind to it. Import only the font weights in Global Constraints from `@fontsource/*` (no Google Fonts requests). `GlyphBackground` uses `assets/taktis-glyph-background.svg`.
- [ ] **Step 4:** Run the test and confirm PASS; run `npm run build`.
- [ ] **Step 5: Commit** `feat: brand tokens, self-hosted fonts and glyph background`.

### Task 3: Content module (all Bahasa copy)

**Files:**
- Create: `src/content.ts`
- Test: `src/content.test.ts`

**Interfaces:**
- Produces: `content` with this shape:
  `{ hero: { eyebrow: string; title: string; lede: string; ctaPrimary: string; ctaSecondary: string }; problem: { title: string; points: string[] }; modules: Module[]; plans: Plan[]; retainer: { name: string; price: string; note: string }; caseStudy: { title: string; before: string[]; after: string[]; note: string }; about: { title: string; body: string[]; name: string | null; photo: string | null }; faq: Faq[]; contact: { title: string; lede: string; privacyNote: string } }`
  `Module = { code: '01'|'02'|'03'|'04'|'05'|'06'|'07'; title: string; summary: string; icon: string; fill: string; stroke: string }`
  `Plan = { id: 'starter'|'bertumbuh'|'custom'; name: string; priceRange: string; forWho: string; includes: string[] }`
  `Faq = { q: string; a: string }`

- [ ] **Step 1: Write the failing tests** `content.test.ts`: exactly 7 modules with codes `01`–`07`, and `fill`/`stroke` pairs `01 #38BDF8/#0369A1`, `02 #818CF8/#4338CA`, `03 #14B8A6/#0F766E`, `04 #FBBF24/#B45309`, `05 #34D399/#047857`, `06 #A78BFA/#6D28D9`, `07 #FB7185/#BE123C`; module titles are Gudang & Stok, Produksi & Perakitan, Integrasi Web & API, Penjualan & Pesanan, Otomatisasi Konten, CRM & Database, Chatbot AI & Layanan; the three plan `priceRange` strings and the retainer price equal the Global Constraints values; `faq.length >= 6`; the serialized `content` contains none of the forbidden terms (run the same term list as the guard); every module `icon` path exists under `assets/iso/`.
- [ ] **Step 2:** Run `npx vitest run src/content` and confirm FAIL.
- [ ] **Step 3: Implement `content.ts`.** Write the Bahasa copy from the spec (sections, problem points, anonymous case study: team counted stock on paper by several people, retyped into Excel, hand-checked against another system; after: phone capture with photos, one query shows differences; About in first person using the owner's reason in the spec). `about.name` and `about.photo` are `null` until the owner supplies them; the About section must render without them. No numbers in the case study.
- [ ] **Step 4:** Run the test and confirm PASS. **Commit** `feat: Bahasa content module`.

### Task 4: Layout, WhatsApp link and analytics wrapper

**Files:**
- Create: `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/lib/whatsapp.ts`, `src/lib/contact.ts`, `src/lib/analytics.ts`, `src/components/ConsentBanner.tsx`
- Test: `src/lib/whatsapp.test.ts`, `src/lib/contact.test.ts`, `src/lib/analytics.test.ts`, `src/components/Header.test.tsx`

**Interfaces:**
- Produces: `buildWhatsAppUrl(number: string, message: string): string` (strips non-digits; a leading `0` becomes `62`); `type ContactOption = { id: 'whatsapp'|'booking'|'form'; label: string; href: string }`; `getContactOptions(cfg: { whatsapp: string; bookingUrl: string | null; formUrl: string | null }): ContactOption[]` (WhatsApp first and always; booking then form only for valid `https:` URLs); `type EventName = 'cta_clicked'|'whatsapp_clicked'|'booking_clicked'|'form_clicked'|'plan_viewed'|'faq_opened'`; `track(name: EventName, props?: Record<string, string | number>): void`; `setConsent(granted: boolean): void`. `Header` and `Footer` take no props and read `site` and `content`.

- [ ] **Step 1: Write the failing tests.** `whatsapp.test.ts`: `buildWhatsAppUrl('6287870851641','Halo TAKTIS & tim')` equals `https://wa.me/6287870851641?text=Halo%20TAKTIS%20%26%20tim`; `'0878-7085 1641'` and `'+62 878 7085 1641'` give the same number. `contact.test.ts`: with both URLs `null` the result is exactly `[whatsapp]`; with valid `https:` URLs it is `[whatsapp, booking, form]`; `http://x`, `javascript:alert(1)` and `''` are ignored. `analytics.test.ts`: before consent `track` loads no script and sends nothing; after `setConsent(true)` it pushes to `window.dataLayer`/`gtag`; `setConsent(false)` stops sending; no property value that looks like an email or phone number is sent. `Header.test.tsx`: nav links are `#layanan, #paket, #studi-kasus, #tentang, #faq, #kontak`; the mobile drawer button toggles `aria-expanded` and closes on Escape.
- [ ] **Step 2:** Run the tests and confirm FAIL.
- [ ] **Step 3: Implement** the three libs and components. GA4 loads only when `VITE_GA_ID` is set and consent is granted. The banner offers "Setuju" and "Tolak", operable by keyboard, and explains in one sentence. Footer uses the tagline logo only.
- [ ] **Step 4:** Run the tests and confirm PASS. **Commit** `feat: header, footer, WhatsApp link, consent-gated analytics`.

### Task 5: Page sections

**Files:**
- Create: `src/sections/Hero.tsx`, `Problem.tsx`, `Services.tsx`, `Plans.tsx`, `CaseStudy.tsx`, `About.tsx`, `Faq.tsx`; modify `src/App.tsx`
- Test: `src/sections/sections.test.tsx`

**Interfaces:**
- Consumes: `content`, `site`, `track`, `buildWhatsAppUrl`.
- Produces: section ids `layanan`, `paket`, `studi-kasus`, `tentang`, `faq`, `kontak` (the contact section comes from Task 6). Each section is a component with no props. `App` renders them in the spec's order inside `<main>`.

- [ ] **Step 1: Write the failing tests:** each section renders its heading from `content` and has the id above; `Services` shows 7 cards each with its code; `Plans` shows 3 plans and the retainer line with the exact price strings; `Faq` buttons toggle `aria-expanded` and fire `track('faq_opened')`; `About` renders with `name` and `photo` both `null`; the Hero shows one button per `getContactOptions` entry, WhatsApp's `href` comes from `buildWhatsAppUrl` and clicking it fires `track('whatsapp_clicked')` (booking fires `booking_clicked`); `CaseStudy` text passes the forbidden-term check.
- [ ] **Step 2:** Run and confirm FAIL.
- [ ] **Step 3: Implement** the sections to the brand rules: H1/H2 Plus Jakarta Sans 800, cards with the 18 px radius, isometric images transparent and cardless, section reveal animations disabled under `prefers-reduced-motion`. Images need meaningful Bahasa `alt` text without forbidden terms.
- [ ] **Step 4:** Run the tests and confirm PASS; open `npm run dev` and check the page at 375 px and 1280 px widths. **Commit** `feat: page sections`.

### Task 6: Contact options section

**Files:**
- Create: `src/sections/Contact.tsx`
- Modify: `src/App.tsx`
- Test: `src/sections/Contact.test.tsx`

**Interfaces:**
- Consumes: `getContactOptions`, `buildWhatsAppUrl`, `track`, `site`, `content.contact`.
- Produces: section `id="kontak"`; `Contact(): JSX.Element` renders one link per `ContactOption` with an `aria-label`, `target="_blank"`, `rel="noopener noreferrer"`, and the `privacyNote` text beneath them.

- [ ] **Step 1: Write the failing tests** `Contact.test.tsx`: with `bookingUrl` and `formUrl` set to `https://` values, three links render in the order WhatsApp, booking, form, each with `rel="noopener noreferrer"`; with both `null`, exactly one link (WhatsApp) renders; clicking each fires `track` with `whatsapp_clicked`, `booking_clicked`, `form_clicked`; the `privacyNote` is visible.
- [ ] **Step 2:** Run `npx vitest run src/sections/Contact` and confirm FAIL.
- [ ] **Step 3: Implement `Contact`** to the brand rules (G2 radii, button weights per the brand kit). The privacy note says that booking and form open Google pages and that what the visitor submits is stored by Google.
- [ ] **Step 4:** Run the test and confirm PASS. **Commit** `feat: contact options section`.

### Task 7: SEO and pre-render

**Files:**
- Create: `src/seo/Head.tsx`, `src/seo/jsonld.ts`, `scripts/generate-seo-files.mjs`, `public/og.png` (1200×630), `scripts/check-build.mjs`
- Modify: `index.html`, `package.json` (`build` runs the generator, then the check)
- Test: `src/seo/jsonld.test.ts`, `scripts/check-build.test.mjs`

**Interfaces:**
- Produces: `buildJsonLd(): object[]` returning Organization, Service (one per plan) and FAQPage built from `content` and `site`. `scripts/generate-seo-files.mjs` writes `dist/sitemap.xml` and `dist/robots.txt` using `site.url`. `scripts/check-build.mjs <dist>` exits 1 on any failure below.

- [ ] **Step 1: Write the failing tests.** `jsonld.test.ts`: FAQPage `mainEntity` length equals `content.faq.length`; Organization `url` equals `site.url`. `check-build.test.mjs`: given a fixture dist, it fails when `index.html` lacks `<html lang="id">`, a `<title>` of 30–65 characters, a meta description of 120–165 characters, `<link rel="canonical" href="…">`, `og:title`, `og:image`, a JSON-LD script, the text of the first FAQ question, or the H1 text; it fails when `sitemap.xml` or `robots.txt` is missing; it fails when any forbidden term appears in `dist`.
- [ ] **Step 2:** Run and confirm FAIL.
- [ ] **Step 3: Implement** the head tags (Bahasa title and description, canonical from `site.url`, OG and Twitter tags), JSON-LD, the sitemap/robots generator and `check-build.mjs`.
- [ ] **Step 4:** Run `npm run build`; confirm `dist/index.html` contains real section text (open it as text, not in a browser) and the check passes. Run `npm run check:confidential`.
- [ ] **Step 5: Commit** `feat: SEO tags, JSON-LD, sitemap, robots and build checks`.

### Task 8: Quality gates

**Files:** Modify as findings require. Create `docs/qa-notes.md` (results only).

- [ ] **Step 1:** Run `npm test`, `npm run build`, `npm run check:confidential`. Expected: all green.
- [ ] **Step 2:** Run a Lighthouse audit (mobile) against `npx vite preview`. Expected: Accessibility ≥ 95, SEO ≥ 95, Best Practices ≥ 90, LCP < 2.5 s, CLS < 0.1. Fix and re-run until met; record scores in `docs/qa-notes.md`.
- [ ] **Step 3:** Keyboard pass: Tab through header, drawer, FAQ, form, consent banner; confirm visible focus on every control. Check contrast of body text on `#F8FAFC` and teal text on white is ≥ 4.5:1.
- [ ] **Step 4:** Search the changed files and the commit messages on the branch (`git log origin/main..HEAD`) for the confidential terms, including the client's name from `.confidential-terms`. Expected: no match.
- [ ] **Step 5: Commit** `test: quality gate results`.

### Task 9: Deploy and pull request

**Files:** Create `README.md` (short: how to edit `content.ts`, run, build, deploy). Modify `wrangler.toml`.

- [ ] **Step 1 (owner action):** Owner logs in with `npx wrangler login`. Owner creates a Google Form (consent notice in its description, email notifications on, responses to a Sheet) and a 30-minute Google Calendar appointment schedule (Google Meet, buffer, minimum lead time, email verification on), then supplies the two URLs for `src/site.config.ts`. Create the Pages project: `npx wrangler pages project create taktis --production-branch main`. No secrets are needed.
- [ ] **Step 2:** Run `npm run build`, then `npx wrangler pages deploy dist --project-name taktis --branch feat-react-site` to get a preview URL. Open it: click the WhatsApp, booking and form buttons, view source and confirm the page text is in the HTML.
- [ ] **Step 3:** Push the branch: `git push -u origin feat/react-site`. If the push is denied for lack of access, run `gh repo fork Divine-Owl/TAKTIS-website --remote` and push there. Open a PR to `main` with `gh pr create`; the title and body must not contain the confidential terms (run the term check on the text first). Body lists: what changed, the preview URL, the Lighthouse scores, and "owner must still supply: About name and photo; Google Form and booking URLs".
- [ ] **Step 4:** Report the PR URL and preview URL. Do not merge.

---

## Self-review notes

- **Spec coverage:** sections → Tasks 3 and 5; brand → Task 2; contact options → Tasks 4 and 6; SEO and pre-render → Task 7; analytics and consent → Task 4; confidentiality → Tasks 1, 3, 7, 8; branch, PR and deploy → Task 9. Deferred items in the spec (Puck, estimator, English, domain, email) have no task, on purpose.
- **Left to the owner:** About name and photo (renders without them), confirming public prices and hero facts, the two Google URLs, Cloudflare access, the `.confidential-terms` entry. The hero metrics (about Rp 500rb, 4 minggu) are not shown until the owner confirms; the Hero uses the lede only.
- **Risks:** `vite-react-ssg` single-page mode is the planned pre-render tool; if it does not fit, the builder picks another static pre-render approach as long as Task 7's `check-build` passes. A database and server-side form are deferred (spec: Contact options).
