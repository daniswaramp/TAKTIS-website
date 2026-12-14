# TAKTIS Website & Brand — Design Source of Truth

Date: 2026-12-15 · Status: **Active Source of Truth (synced to live website implementation)**

> **Note:** The live TAKTIS website (`main`) has evolved beyond the original 2026-12-05 single-page spec into a multi-page, dual-theme, interactive web platform. This document reflects the current state of the website and serves as the design source of truth for the TAKTIS business.

---

## 1. Intent & Brand Positioning

TAKTIS is an IT solution and agentic automation partner for Indonesian UMKM, solopreneurs, educational/training institutions, and research teams. The core promise is **"Kerja lebih sedikit, hasil lebih banyak"** (*work less, gain more*)—replacing manual counting, scattered spreadsheets, and repetitive admin with connected, reliable automation.

The website serves three roles:
1. **Product & Capability Showcase:** Visitors immediately see how TAKTIS works through interactive visuals (`CrowdHeroStage`, `HeroAnalytics` operational snapshot, interactive module mini-dashboards, and sector workflows).
2. **Clear Commercial Bridge:** Prospective clients understand the 7 core modules (+ 6 extension modules), 8 industry solutions, transparent starting price tiers, and anonymous case study.
3. **Direct Lead & Content Platform:** Visitors can reach TAKTIS via WhatsApp or the on-site contact form (Cloudflare D1 + Turnstile), while the owner can manage pages, navigation, and leads via `/admin` (Puck studio).

---

## 2. Design System & Visual Language (Business Source of Truth)

### 2.1 Color Tokens & Dual Theme (Light + Dark)
Defined in `src/styles/tokens.ts`, `tailwind.config.ts`, and CSS custom properties in `src/styles/index.css` (`darkMode: 'class'`, persisted in `localStorage` under `taktis-theme`).

**Core Brand Palette (`src/styles/tokens.ts`):**
- Deep Navy: `#0C2C49`
- Navy: `#133C61`
- Logo Teal: `#1C737F`
- Accent Teal: `#0D9488`
- Bright Teal: `#14B8A6`
- Canvas: `#F8FAFC`
- White: `#FFFFFF`
- Slate Tint: `#F1F5F9`
- Border: `#CBD5E1`
- Body: `#475569`

**Semantic Theme Variables:**

| Token | Light Mode (`:root`) | Dark Mode (`html.dark`) |
|---|---|---|
| `--bg` | `#F8FAFC` | `#0A0A0A` |
| `--surface` | `#FFFFFF` | `#141414` |
| `--surface-raised` | `#FFFFFF` | `#1C1C1C` |
| `--surface-tint` | `#F1F5F9` | `#1B1B1B` |
| `--fg-strong` | `#0C2C49` | `#F8FAFC` |
| `--fg-navy` | `#133C61` | `#E4E4E7` |
| `--fg-body` | `#334155` | `#D4D4D8` |
| `--fg-muted` | `#475569` | `#A1A1AA` |
| `--fg-subtle` | `#475569` | `#94A3B8` |
| `--border` | `#CBD5E1` | `#2A2A2A` |
| `--accent` | `#1C737F` | `#14B8A6` |
| `--accent-hover` | `#0D9488` | `#2DD4BF` |
| `--accent-bright` | `#14B8A6` | `#5EEAD4` |
| `--accent-fg` | `#FFFFFF` | `#042F2E` |
| `--glass-bg` | `rgba(248, 250, 252, 0.78)` | `rgba(10, 10, 10, 0.84)` |
| `--pill-bg` | `#FFFFFF` | `#262626` |
| `--topo-line` | `#64748B` (opacity `0.14`) | `#2DD4BF` (opacity `0.11`) |

**Status & Elevation:**
- Sync / Positive: `--status-sync-bg` / `--status-sync-fg` (`#0F766E` light, `#5EEAD4` dark), `--check-fg` (`#0D9488` light, `#2DD4BF` dark).
- Warning / Missing Data: `--status-miss-bg` / `--status-miss-fg` (`#B45309` light, `#FCD34D` dark).
- Shadows: `--shadow-ambient` and `--shadow-elevated` (with subtle top inner highlight in dark mode).

### 2.2 Typography
- **Font Family:** **DM Sans** (`@fontsource/dm-sans` weights 400, 400-italic, 500, 600, 700) is the unified font across `display`, `sans`, and `mono` in `tailwind.config.ts`.
- **Numeric Alignment:** `.tabular-nums` (`font-variant-numeric: tabular-nums`) is used for prices, module codes (`01`–`13`), and operational metrics.
- **Heading Scale & Treatment:**
  - Hero `<h1>`: Bold, uppercase, `leading-[1.08]`, `tracking-[-0.02em]`, with key phrase highlighted in `text-accent`.
  - Page `<h1>`: `text-3xl sm:text-5xl font-semibold leading-[1.15] tracking-[-0.02em]`.
  - Section `<h2>`: `text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.015em]`.
  - All headings use `text-wrap: balance`.
  - In light mode, unboxed section copy carries a subtle light backdrop halo (`text-shadow: 0 1px 12px rgba(248, 250, 252, 0.9)`) for legibility over the topography canvas.

### 2.3 Radii, Surfaces & Controls
- **Radii:** Token scale `lg: 24px`, `md: 18px`, `sm: 12px`, plus concentric squircle helpers (`.outer-squircle: 20px`, `.inner-squircle: 10px`).
- **Cards & Glass:** `.surface-card` (`--surface` + `--card-border`) and `.glass-surface` (`--glass-bg` + `backdrop-filter: blur(12px)`).
- **Buttons:** Full pill (`rounded-full`), minimum `44px` touch target height, `.btn-tactile` press feedback (`scale(0.97)`).
- **Segmented Controls:** `.segmented` glass container with a sliding `.segmented-indicator` pill (`--dur-morph: 220ms`, `--ease-morph`).

### 2.4 Background, Brand Marks & Illustrations
- **Topography Background (`TopographyBackground.tsx`):** Fixed full-viewport WebGL contour field (`--topo-bg`, `--topo-line`) with subtle pointer lift and click ripple interactions. Respects `prefers-reduced-motion` and low-end device constraints (`src/lib/topoSchedule.ts`).
- **Brand Marks (`src/components/Icons.tsx`):** `TaktisWordmark` (used in Header and Footer) and `TaktisMark` inline SVGs bound to `--fg-strong` and `--accent`, adapting automatically to light/dark themes.
- **Hero Interactive Stage (`CrowdHeroStage.tsx`):** Multi-lane (`far`, `mid`, `near`) animated crowd using `public/peeps/buyer-01..12.svg` and `seller.svg`, illustrating inbound buyer signals being processed and resolved by TAKTIS automation.
- **Sector & Module Visuals:**
  - Sector workflow diagrams (`public/workflow/peep-*.svg`, `prop-*.svg`, `taktis-hub-emblem.svg`).
  - Isometric module/hero SVGs (`assets/iso-module-01..07.svg`, `assets/iso-hero-*.svg`) and transparent WebP mascots (`assets/taktis-mascot*.webp`).

### 2.5 Motion & Transitions
- **Timing Tokens:** `--ease-morph: cubic-bezier(0.22, 1, 0.36, 1)`, `--dur-morph: 220ms`, `--dur-swap: 180ms`.
- **Scroll Reveals:** `.reveal-group` / `.reveal-item` with bidirectional fade/translate and `:nth-child` / `--stagger` delay (`35ms` step, capped at 3).
- **Shared-Element Handoff & Route Morph:** `ctaHandoff.ts` animates the primary consultation CTA between Hero/page sections and the sticky Header; `morph.ts` coordinates View Transitions (`triggerRouteMorph`) across route changes.
- **Accessibility:** Global `prefers-reduced-motion` rules freeze animations/transitions while preserving visible final states.

---

## 3. Information Architecture & Pages

Built as a pre-rendered multi-page static site (`vite-react-ssg`) with Indonesian (`id`) default HTML and client-side `ID` / `EN` switching (`src/i18n.tsx`, `src/content.ts`, `src/content.en.ts`).

### 3.1 Global Shell (`src/components/Layout.tsx`)
- **Header (`Header.tsx`):** Sticky glassmorphic bar with `TaktisWordmark`, 5 top-level nav links (`Layanan`, `Solusi`, `Paket`, `Studi Kasus`, `Tentang`—or dynamic nav from `/api/site`), `ID`/`EN` language switcher, Light/Dark theme toggle, shared-element consultation CTA, and mobile drawer menu.
- **Footer (`Footer.tsx`):** `TaktisWordmark`, social/contact icon buttons (WhatsApp, Instagram, LinkedIn), 6-link site map, legal links, cookie settings trigger, and copyright/tagline.
- **Utilities:** `ScrollProgress` bar, `BackToTop` button, and `ConsentBanner` (gates optional Google Analytics via `VITE_GA_ID`).

### 3.2 Routes & Section Composition (`src/lib/pages.ts`, `src/routes.tsx`, `src/pages/Pages.tsx`)
- **`/` (Beranda / Home):**
  1. `Hero`: Uppercase headline, value proposition, primary consultation CTA + WhatsApp CTA, and `CrowdHeroStage`.
  2. `HeroAnalytics`: Interactive Coffee Shop operational snapshot (`Stock & Runway` expandable rows + 6-month order growth SVG sparkline).
  3. `Problem`: Core operational pain points for UMKM/solopreneurs.
  4. `ServicesPreview`: Interactive 7-module selector (desktop rail + detail card; mobile accordion) linking to module detail pages.
  5. `SectorPreview`: Segmented switcher previewing 3 key sectors with Before/After comparisons.
  6. `HowItWorks`: Step-by-step engagement flow.
  7. `CaseStudyPreview`: Anonymous before/after reconciliation highlight.
  8. `Plans`: 3-tier pricing cards.
  9. `Faq`: Expandable accordion FAQ.
  10. `CtaBar`: Closing conversion band.
- **`/layanan` & `/layanan/01`–`07`:**
  - Full services overview + individual `ModuleDetailPage` routes featuring interactive `ModuleMiniDashboard` demos.
  - **7 Core Modules:** `01` Gudang & Stok, `02` Produksi & Perakitan, `03` Integrasi Web & API, `04` Penjualan & Pesanan, `05` Otomatisasi Konten, `06` CRM & Database, `07` Chatbot AI & Layanan.
  - **6 Extension Modules:** `08` Pemantau Pasar & Harga, `09` Analitik & Iklan, `10` Kalkulator Omzet & Laba, `11` Email Perkenalan Bisnis, `12` Modul Belajar & Animasi, `13` Pelacakan & Riset.
- **`/solusi` & `/solusi/:sector`:**
  - Sector index (`SolusiPage`) and 8 `SectorDetailPage` routes with `SectorWorkflow` visuals across 3 groups:
    - *Usaha:* `fnb-retail`, `manufaktur-kecil`, `distribusi-logistik`, `kreator-media`, `eksportir`, `event-komunitas`.
    - *Pendidikan:* `sekolah-pelatihan`.
    - *Riset:* `riset`.
- **`/paket`:** Pricing tiers (`Starter` Mulai dari Rp 499rb, `UMKM Bertumbuh` Mulai dari Rp 1,999jt [featured], `Full Custom` Mulai dari Rp 3,999jt) + FAQ + CTA.
- **`/studi-kasus`:** Anonymous stock reconciliation story (paper/Excel drift to real-time mobile capture & unified query) paired with an interactive Module 01 mini-dashboard.
- **`/tentang`:** First-person founder narrative and 3 core working pillars.
- **`/kontak`:** On-site `ContactForm` (validated via `src/lib/contactForm.ts`, protected by honeypot + Cloudflare Turnstile, stored in D1) alongside WhatsApp (`site.config.ts`) and optional `bookingUrl` / `formUrl` (rendered only when configured).
- **Legal Pages:** `/privasi`, `/syarat`, `/cookie`, `/hapus-data`.
- **Dynamic & Admin Routes:** `*` (`CustomPage` backed by D1/Puck) and `/admin` (`AdminPage`—Puck visual editor with `puck-crystal.css`, navigation editor, and D1 leads table).

---

## 4. Technical Architecture & Constraints

- **Stack:** React 18, TypeScript, Vite, Tailwind CSS v3, `react-router-dom` v6, `vite-react-ssg`, `@measured/puck`.
- **Hosting & Backend:** Cloudflare Pages (`taktis` / `taktis.pages.dev`) with Pages Functions (`functions/api/contact.ts`, `leads.ts`, `pages.ts`, `site.ts`) and Cloudflare D1 (`taktis-contacts`, migrations `0001_messages.sql`, `0002_pages.sql`, `0003_site_settings.sql`).
- **SEO & Build Verification:** `src/seo/Head.tsx` (per-page title, description, canonical, Open Graph, JSON-LD), `scripts/generate-seo-files.mjs` (`sitemap.xml`, `robots.txt`), `scripts/check-build.mjs`, Vitest + Node tests (`npm test`), and `npm run check:confidential`.
- **Confidentiality & Content Rules:**
  - Never expose confidential client names, internal project identifiers, or industry-specific jargon from private engagements in `src/`, `public/`, `assets/`, `index.html`, or `dist/`.
  - No invented metrics, testimonials, or client logos.
  - Pricing is presented as transparent starting ranges (`Mulai dari ...`), and contact relies on WhatsApp + the D1 contact form (no public email address unless configured in `site.config.ts`).
