# TAKTIS Website — Design

Date: 2026-12-05 · Status: **approved by owner 2026-12-05; revised 2026-12-06 (EN/ID language switcher, "Tentang kami" voice, scroll snap and section reveal added at owner request; Google Form and Google Calendar booking replace the database and Function; no database in v1)**

## 1. Intent and why

TAKTIS is an IT solution and automation partner for Indonesian solopreneurs and UMKM in their first years. The owner started it because many small owners still count and record by hand, so their numbers drift from reality, and a one-person business cannot multitask. TAKTIS shows how agentic automation lets them work less and gain more.

The website is a **bridge between the owner and a prospective customer**. In one visit a stranger should understand: what TAKTIS does (services), what it costs (plans), who is behind it (About), and how to reach the owner. It is not an app, a dashboard, or a CRM.

## 2. Goals, non-goals, anti-goals

**Goals**
- A single page, Bahasa Indonesia by default with an EN/ID switcher (client-side; pre-rendered HTML is Indonesian), with sections: Hero, Masalah, Layanan (7 modul), Paket (3 tier + retainer), Studi Kasus (anonim), Tentang Saya, FAQ, Kontak.
- Three ways to reach the owner: a WhatsApp button (always present), a "Jadwalkan Konsultasi Gratis" button to a Google Calendar booking page, and a Google Form for written enquiries. The booking and form buttons appear only once the owner has set their URLs.
- Looks like the TAKTIS brand kit (Crystal / Light Swiss Blueprint) with no invented design.
- Costs nothing to run at launch; editable by the owner as plain files in a local folder.

**Non-goals (now)**
- `/admin` Puck visual editor, login, client portal, live CRM screens.
- Live price estimator (the prototype has one; it is dropped from v1 to keep the page simple).
- Custom domain and custom email (deferred; see constraints).

**Anti-goals (a failure even if it "works")**
- Any mention of the confidential client (the confidential client) on the site, in the repo branch, or in page metadata.
- Invented numbers, testimonials, or client logos.
- A case study that only makes sense to factory staff (PPIC, SAP, slab).
- Dead-end contact: no visible way to reach the owner (WhatsApp is always shown, even if the form and booking URLs are unset).

## 3. Constraints

- **Free tier only:** Cloudflare Pages on `*.pages.dev`; Google Form (responses in a Google Sheet, email notifications on) and Google Calendar appointment schedule. No database and no server code in v1.
- **No custom domain yet.** Email Routing/Sending need a Cloudflare-managed domain, so there is no `@taktis` address yet. Contact email shown on the site is the owner's Gmail or omitted. Contact address and site URL live in one config file so the later swap is one edit.
- **Brand source of truth:** Notion "TAKTIS Brand Kit & Guidelines" v1.0 and the Crystal prototype. `Design.md` in the old repo is older (has the 32px grid); where they differ, the brand kit wins.
- **Confidentiality:** the confidential client is an upcoming case, unnamed. The case study repo (`daniswaramp/grp-slab-stock-reconciliation`) is used as the story but is shown anonymously and is not linked (its name and README identify PPIC/GRP).
- **GitHub:** work happens on a **new branch of `Divine-Owl/TAKTIS-website` and is opened as a PR**; `main` is not touched until the owner merges.

## 4. Approaches considered

| | A. Static HTML | B. Astro | C. Next.js + Puck |
|---|---|---|---|
| Edit locally | any file | components + text files | browser editor + code |
| Effort | smallest | medium | largest |
| Trade-off | repetition | extra structure for a one-pager | login, auth, heavy for launch |

The owner asked for React or Angular. **Chosen: React + Vite + TypeScript with build-time pre-rendering** (static HTML per page, for SEO and link previews). Reasons: Puck (planned for later) is React-based; the 19 prototype components map onto React components; Angular has no Puck equivalent and is heavier. The pre-rendering add-on is the designer's call; React itself was the owner's pick.

## 5. Decisions

**Stack:** React 18, Vite, TypeScript, Tailwind (brand tokens in config), a pre-render plugin for static output, Cloudflare Pages. Content (Bahasa text, prices, FAQ, case study, About) lives in one `content.ts` so the owner edits words without touching components.

**Design tokens (from the brand kit):** Deep Navy `#0C2C49`, Navy `#133C61`, Logo Teal `#1C737F`, Accent Teal `#0D9488`, Bright Teal `#14B8A6`, Canvas `#F8FAFC`, White, Slate Tint `#F1F5F9`, Border `#CBD5E1`, Body `#475569`. Fonts: Plus Jakarta Sans 800/700 (headings), Inter 700/600/500/400 (UI and body), JetBrains Mono 700/600/500/400 (codes, labels, glyph field), by the role table in the brand kit. Radii 24/18/12. Glyph background (no grid). Isometric illustrations transparent and cardless. Header uses `Logo+Title.svg`; footer uses `Logo+Title+Tagline.svg` with no extra tagline. Assets are copied from the existing repo's `assets/`.

**Sections and content**
- **Hero:** promise "kerja lebih sedikit, hasil lebih banyak" for UMKM/solopreneur; CTAs WhatsApp and "Konsultasi Gratis". Quick facts from the prototype (starts about Rp 500rb, 4 minggu) stay only if the owner confirms.
- **Masalah:** manual counting drifts from reality; one person cannot do everything; agentic automation takes the repetitive part.
- **Layanan:** the 7 modules with isometric icons: Gudang & Stok, Produksi & Perakitan, Integrasi Web & API, Penjualan & Pesanan, Otomatisasi Konten, CRM & Database, Chatbot AI & Layanan.
- **Paket:** Starter Rp 500rb–1,2jt · UMKM Bertumbuh Rp 2,5–3,5jt · Full Custom Rp 5,4–7,5jt · retainer optional Rp 400rb/bln (from the prototype; shown as ranges).
- **Studi Kasus (anonim, universal):** a team counted stock on paper by several people, retyped into Excel, then hand-checked against another system. After: people capture counts and photos on a phone, the data team pulls one query and sees differences. Real-time sync, photo evidence. No numbers until the owner has real ones. No names, no PPIC/SAP/slab words.
- **Tentang Saya:** the owner's reason (section 1) in first person ("saya"), plus how they work with small owners. Name, photo, and extra background: owner to supply.
- **FAQ and Kontak:** from the prototype FAQ, edited for Bahasa. Contact: WhatsApp link (number from `Design.md`), a booking button and a Google Form link.

**Contact options (replaces the earlier database and Function design):** `site.config.ts` holds `whatsapp`, `bookingUrl` and `formUrl`. The Contact section shows WhatsApp first, always; the booking and form options appear only when their URL is set. Links open in a new tab with `rel="noopener noreferrer"`. The owner creates (outside the repo) a Google Form with a privacy/consent notice in its description and email notifications on, and a 30-minute "Konsultasi Gratis" appointment schedule in Google Calendar (Google Meet, buffer, minimum lead time, email verification on, a question "Proses apa yang paling merepotkan?"). Booking and form visitors leave the site for Google's pages, so the consent banner text mentions it. Tracked events: `cta_clicked`, `whatsapp_clicked`, `booking_clicked`, `form_clicked`, `plan_viewed`, `faq_opened`. A database and server-side form (Neon Postgres or Supabase) are a later upgrade when leads justify branded forms and direct Notion entries.

**SEO:** Bahasa title and description, Open Graph image, `sitemap.xml`, `robots.txt`, JSON-LD organization data.

**Repo plan:** branch `feat/react-site` from `main`; new React app in the repo; old prototype files and the the confidential client case-study section removed from the branch; PR to `main`. Note: `main` history still contains the client name; fixing that needs a history rewrite or making the repo private, which is the owner's later call.

## 6. Left to the builder
Component breakdown, folder layout, pre-render plugin choice, Bahasa copy polish within the facts above, accessibility checks (contrast, keyboard, reduced motion), responsive layout, and a short README for editing content. Verification: `npm run build` passes, pre-rendered HTML contains the text, Lighthouse run, and a grep proves no "the client name" string anywhere in the branch.

## 7. Open items for the owner
1. Name and photo for "Tentang Saya"; confirm "saya" over "kami".
2. Confirm showing the 3 price ranges publicly.
3. Confirm hero facts (Rp 500rb-an, 4 minggu).
4. Create the Google Form (with consent notice and email notifications) and the Google Calendar appointment schedule, then give the two URLs; until then those buttons stay hidden.
5. Prerequisites before deploy: Cloudflare login for Wrangler. No secrets are needed.
