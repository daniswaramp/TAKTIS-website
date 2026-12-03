# TAKTIS — Website Design System & Architecture (`Design.md`)

**Brand:** TAKTIS (`SOLUSI OPERASIONAL BISNIS`)  
**Positioning:** IT Solution & Automation Partner untuk UMKM & Solopreneur  
**Primary Contact:** `087870851641` (Prames)  
**Design Direction:** **Swiss Operational Blueprint** — structured modular clarity, high-contrast light surfaces, technical precision without developer-only jargon.

---

## 1. Color Tokens & Surfaces

| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| **Canvas Light** | `#F8FAFC` | Primary page background with `32px × 32px` subtle blueprint grid (`rgba(11, 25, 44, 0.045)`) |
| **Surface Card** | `#FFFFFF` | Module cards, estimator controls, FAQ items, modals |
| **Navy 900 (Primary Ink)** | `#0B192C` | Primary headings, primary CTA buttons, dark contrast sections (`#upgrade`, estimator summary) |
| **Navy 950 / 800 / 700** | `#060E1A` / `#112540` / `#1A365D` | Footer, dark card surfaces, subtle dark borders |
| **Teal 600 (Operational Accent)** | `#0D9488` | Active states, primary highlights, toggles, selection rings |
| **Teal 500 / 700** | `#14B8A6` / `#0F766E` | Isometric SVG strokes, dark-mode accents, eyebrow labels |
| **Border Hairline** | `#E2E8F0` (`slate-200`) | Crisp `1px` structural dividers and card outlines |
| **Body Text** | `#475569` (`slate-600`) | Readable paragraph and card descriptions |

---

## 2. Typography System

- **Display / Headings (`font-display`):** `Plus Jakarta Sans` (weights `600`, `700`, `800`) — geometric, modern, and authoritative for `<h1>`–`<h3>` and card titles.
- **Body / UI (`font-sans`):** `Inter` (weights `400`, `500`, `600`, `700`) — high legibility across forms, tables, and descriptions.
- **Technical / Meta (`font-mono`):** `JetBrains Mono` (weights `400`, `500`, `600`) — section eyebrows (`MODUL 01`), pricing figures, badges, and status tags.

---

## 3. Logo & Visual Ornaments

- **Brand Mark:** Custom inline SVG — `#0B192C` rounded-square (`rx="10"`) containing a `#14B8A6` horizontal bar and `#FFFFFF` stylized `"T"` checkmark with a `#14B8A6` accent dot, paired with the bold `TAKTIS` wordmark and uppercase `SOLUSI OPERASIONAL BISNIS` subtitle.
- **Isometric Ornaments (`#upgrade`):** Three custom code-rendered isometric SVG illustrations (`210×86` viewBox) visually explaining TAKTIS's core value pillars:
  1. **Auto-Konten & Posting Terjadwal:** Isometric video cube branching into 3 multi-channel distribution nodes.
  2. **Stok & Data Real-Time:** Isometric warehouse boxes syncing into a relational database cylinder.
  3. **Dashboard & Notifikasi 24/7:** Isometric control panel display paired with an AI responder node.

---

## 4. Layout, Grid & Scroll-Snap Architecture

- **Container:** `max-w-7xl` (`1280px`) centered with `px-4 sm:px-6 lg:px-8`.
- **Sticky Header:** Glassmorphic bar (`rgba(248, 250, 252, 0.88)` + `backdrop-filter: blur(14px)`), height `~66px`, single-line navigation (`Solusi`, `Estimasi` with live module count badge, `Arsitektur`, `Studi Kasus`, `Konsultasi`) + mobile drawer.
- **Desktop-Priority Scroll-Snap:**
  - Base: `scroll-snap-type: y proximity` for shorter viewports.
  - Desktop (`@media (min-width: 1024px) and (min-height: 760px)`): `scroll-snap-type: y mandatory`.
  - Each `main > section` and `footer` uses `scroll-snap-align: start; scroll-margin-top: 66px;` and `min-height: calc(100vh - 66px)` with vertical centering.
- **Section Progress Dots (`#section-dots`):** Fixed right-edge vertical pill (visible on `lg:` screens) tracking the active section (`#top`, `#upgrade`, `#solusi`, `#estimator`, `#arsitektur`, `#studi-kasus`, `#faq`, `#konsultasi`).

---

## 5. Motion & Interaction Rules

- **In & Out Scroll Choreography (`IntersectionObserver`):** Sections toggle `.in-view` on both entry and exit (`threshold: 0.14`, `rootMargin: '-4% 0px -4% 0px'`). Each section has a distinct transition:
  1. **Hero (`#top`):** Asymmetric horizontal split (left copy `-40px`, right console `+40px scale(0.96)`).
  2. **Upgrade Sistem (`#upgrade`):** Header drop + 3D perspective card rise (`perspective(900px) rotateX(10deg)`).
  3. **7 Modul Sistem (`#solusi`):** Springy zoom-pop (`scale(0.88)` with `cubic-bezier(0.34, 1.38, 0.64, 1)`).
  4. **Estimator (`#estimator`):** Converging left/right columns (`±44px`).
  5. **Arsitektur (`#arsitektur`):** Skewed telemetry sweep (`translateX(-26px) skewX(-3deg)`).
  6. **Studi Kasus (`#studi-kasus`):** Timeline horizontal unfold (`scaleX(0.92)` from right origin).
  7. **FAQ (`#faq`):** Crisp vertical card unfold.
  8. **Konsultasi (`#konsultasi`):** Blur-to-sharp focal rise (`filter: blur(4px)` → `0`).
  9. **Footer:** Grounded curtain slide-up.
- **Accessibility:** `@media (prefers-reduced-motion: reduce)` disables scroll-snap and transforms cleanly.
- **Interactive Affordance Rule:** Non-interactive card containers (module cards, tech stack cards) have **no hover effects**; hover feedback is reserved strictly for clickable buttons, links, tabs, toggles, and progress dots.

---

## 6. Section & Feature Inventory

1. **Hero:** Positioning copy, dual CTAs (`Rancang & Hitung Estimasi`, `Chat Prames`), 3 key metrics (`Rp 500rb-an`, `4 Minggu`, `Infrastruktur Modern`), and an interactive **Simulasi Ringkas** card (`Overview`, `Auto-Pipeline`, `Integrasi`).
2. **Upgrade Sistem (`#upgrade`):** 3-pillar comparison with isometric SVG ornaments.
3. **7 Modul Sistem (`#solusi`):** Grid of 7 modular services (`01 Warehouse Management System` through `07 Chatbot for Customer Services`) with `Lihat Detail` modal and `+ Pilih` estimator sync.
4. **Interactive Estimator (`#estimator`):**
   - 3 complexity tiers (`Starter` Rp 500rb–1,2jt, `UMKM Bertumbuh` Rp 2,5jt–3,5jt, `Full Custom` Rp 5,4jt–7,5jt).
   - 7 module toggles + optional Retainer (`Rp 400.000/bln`).
   - Live itemized breakdown showing base tier, each selected module (`0.75x`–`1.0x` range with `Hemat Paket 25%` note), weekly hours saved, and 1-click WhatsApp/Clipboard export.
5. **Arsitektur & Tech Stack (`#arsitektur`):** Filterable 10-item stack (`Semua`, `Frontend & DB`, `Automation & AI`, `Storage & Scraping`) + 6 omnichannel badges (`WhatsApp`, `Facebook / IG`, `TikTok`, `YouTube`, `Telegram`, `Web Page`).
6. **Studi Kasus (`#studi-kasus`):** `Blecet Rims (BR/12/26/01)` — Setup `Rp 5.400.000`, Retainer `Rp 400.000/bln`, interactive 4-week implementation tabs (`Minggu 1`–`Minggu 4`).
7. **FAQ (`#faq`):** 4-item interactive accordion addressing data ownership, Excel/Sheets migration, starter scope, and post-launch training.
8. **Konsultasi (`#konsultasi`):** Form (`Nama`, `Bisnis/UMKM`, `WhatsApp`, `Fokus Utama`, `Catatan`) generating a formatted brief modal with direct WhatsApp launch and copy fallback.

---

## 7. Copy & Localization Standards

- Keep user-facing micro-labels clear and accessible to Indonesian UMKM owners:
  - Use **CONTOH SISTEM // SIMULASI RINGKAS** instead of internal ops jargon.
  - Use **TERHUBUNG WA & SOSMED** instead of `API & WEBHOOK READY`.
  - Pair English terms with Indonesian explanations (e.g., `Tahapan Pengerjaan`, `Persiapan Server`, `Otomasi Konten`, `Aplikasi & Data`, `Uji Coba & Go-Live`).
  - Avoid internal pricing/infra jargon such as `"Near-Free"` or `"Commercial-Safe"` in public-facing copy.
