# TAKTIS Website & Brand Assets — Milestones & Progress

Last synced: 2026-12-05 (WIB)  
Notion Hub: [Website](https://app.notion.com/p/42bd928e771080ed90b7c398b553b82e) · [TAKTIS Brand Kit & Guidelines](https://app.notion.com/p/42cd928e7710816f8142d4c89439cdee)

## Milestone Summary

| ID | Milestone | Status | Target Date | Key Deliverables |
| --- | --- | --- | --- | --- |
| **M1** | Brand Identity, Logo & 3D Isometric Vector Suite | Done | 2026-12-04 | `assets/taktis-logo-*.svg`, `assets/taktis-favicon.svg`, `assets/iso-module-01..07.svg`, `assets/iso-hero-*.svg`, Brand Kit v1.0 |
| **M2** | Crystal UI Design System & Component Library | Done | 2026-12-05 | Crystal (`0.47`) glassmorphism system, G2 radius tokens (`24px`/`18px`/`12px`), `components/` library |
| **M3** | Bilingual Website Prototype + Glyph Background | Done | 2026-12-05 | `taktis_blueprint_preview.html` (EN/ID, 6 pages, interactive Glyph Canvas, `32px` grid removed) + 4 Glyph SVGs (`1600×900`, `3:4`, `9:16`, `16:9` at 1080p) |
| **M4** | Brand Guidelines Typography & Cross-Platform Sync | Done | 2026-12-05 | Exact per-role font weights (`Plus Jakarta Sans` `700`/`800`, `Inter` `400`–`700`, `JetBrains Mono` `400`–`700`) documented in Notion; assets synced to GitHub & Notion |
| **M5** | Supabase CRM + Visual Canvas (Puck) & Production Deploy | To Do | 2026-12-14 | **Supabase** (`site_settings`, `pages.puck_data`, `sections`, `leads`) + **Puck Visual Canvas** (`/admin` Wix-like drag-and-drop editor), replace provisional email (`DECISION-LOG D9`), SEO/OG metadata, form webhook, Cloudflare Pages deploy |

## Next Up (M5)

- [x] Draft Supabase schema (`supabase/schema.sql` with `puck_data` JSONB + RLS) and EN/ID seed (`supabase/seed.sql`)
- [ ] Build `/admin` **Puck Visual Canvas** registering Crystal (`0.47`) components as draggable blocks, saving `puck_data` to Supabase
- [ ] Update public site to render live `puck_data` from Supabase (with static fallback) while preserving Crystal `0.47` & Glyph Background
- [ ] Connect contact inquiry dispatch form to Supabase `leads` + n8n webhook endpoint
- [ ] Replace provisional contact email (`daniswaramp@gmail.com`) with official TAKTIS domain address
- [ ] Configure Open Graph / social preview metadata and `sitemap.xml` / `robots.txt`
- [ ] Deploy public site, `/admin` Puck editor, and `assets/` to Cloudflare Pages
