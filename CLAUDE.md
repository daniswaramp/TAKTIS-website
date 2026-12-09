# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

TAKTIS marketing site (Indonesian, with an English toggle): React 18 + Vite + TypeScript + Tailwind v3, pre-rendered to static HTML with `vite-react-ssg`, hosted on Cloudflare Pages (project `taktis`) with one Pages Function backed by D1. `README.md` (in Indonesian) covers editing content, deploy and reading form submissions.

## Commands

Run from this folder (it is the git root; the shell is PowerShell on Windows).

```powershell
npm run dev                                   # http://localhost:5173
npm test                                      # vitest run + node --test scripts/*.test.mjs
npx vitest run src/motion.test.tsx            # one test file
npx vitest run -t "Faq panels"                # tests by name
node --test scripts/check-build.test.mjs      # one script test
npx tsc --noEmit                              # typecheck (no lint script exists)
npm run build                                 # SSG build + sitemap/robots + check-build
npm run check:confidential                    # scan published folders for forbidden terms
```

Preview deploy: `npx wrangler pages deploy dist --project-name taktis --branch feat-react-site`. Production is the same command with `--branch main`; `.github/workflows/deploy.yml` also does that on every push to `main` (needs the `CLOUDFLARE_API_TOKEN` repo secret; it cannot see the untracked `.confidential-terms`).

## Architecture

- **Pages.** `src/lib/pages.ts` is the single list of pages (ids and paths, same order as `ui.nav`). `src/routes.tsx` maps each to a component in `src/pages/Pages.tsx`, which only composes sections from `src/sections/` plus `<Head page=... />`. Each route becomes its own HTML file at build. Adding a page means touching `pages.ts`, `routes.tsx`, `Pages.tsx`, `ui.nav` and `seo.pages` in both content files; the sitemap and `check-build` follow automatically.
- **Sector pages.** `/solusi` (hub) and `/solusi/<id>` (one page per sector) are driven by `content.sectors` in both content files; one `SectorPage` component renders any of them (`src/sections/Sector.tsx`, `SectorHub.tsx`, `SectorPicker.tsx` on the homepage). The ids live in `src/lib/sectorIds.ts`; `pages.ts` repeats them as literal `sectorPages` entries because both build scripts read every path in that file by regex (never put path-like text in its comments). `src/lib/pages.test.ts` keeps the two lists equal. To add a sector: add its id to `sectorIds.ts`, a literal entry to `sectorPages`, and a `sectors` entry in `content.ts` and `content.en.ts` (title 30-65 and description 120-165 characters, counted with `&` as `&amp;`). `content.modules` is exactly the 7 core modules (a test pins it); sector-only modules 08-13 live in `content.extensionModules` and reuse existing icons until new artwork is drawn. Sector examples are labelled "Contoh skenario": never present them as real clients.
- **Sections are direct children of `<main>`** (rendered by `Layout`). The scroll snap and scroll-reveal CSS target `main > section > *`, so keep that nesting when adding sections.
- **Content and i18n.** All copy lives in `src/content.ts` (Indonesian, defines the `Content` type) and `src/content.en.ts` (must match its shape). Components read it with `useContent()` from `src/i18n.tsx`. Pre-rendered HTML is always Indonesian; a saved `taktis-lang` choice is applied after hydration. Contact values (WhatsApp number, site URL, Turnstile key, optional booking/form URLs) live only in `src/site.config.ts`.
- **SEO.** `src/seo/Head.tsx` builds per-page title, description, canonical, Open Graph and JSON-LD from content. `scripts/generate-seo-files.mjs` writes `sitemap.xml` and `robots.txt` (reading `site.config.ts` and `pages.ts` by regex) and moves `<meta charset>` to the top of `<head>`. `scripts/check-build.mjs` fails the build if any page's pre-rendered HTML breaks the rules (lang, title/description length and uniqueness, canonical, one h1, JSON-LD, first FAQ text, forbidden terms).
- **Contact form.** `ContactForm` posts to `functions/api/contact.ts` (Cloudflare Pages Function). It validates with `src/lib/contactForm.ts` (shared with the client), checks a honeypot field, verifies Turnstile when `TURNSTILE_SECRET` is set, and inserts into the D1 `messages` table (binding `DB`, schema in `migrations/`). The optional `sector` field (a sector id, `lainnya` or empty, via `sanitizeSector` in `src/lib/sectorIds.ts`) is stored in `messages.sector` (migration `0002`; apply it to D1 before deploying a build that sends the field). Messages are not forwarded anywhere. `supabase/` holds an older SQL schema/seed, and `admin/index.html` (a separate Puck + Supabase page, outside the React app) still uses it; it is not part of the contact-form path.
- **Motion layer.** `src/styles/index.css` holds the animation CSS (scroll-driven reveals under `@supports`, stagger via `:nth-child` ranges, spotlight, marquee, view transitions for page changes, background orbs). Small JS helpers are in `src/lib/` (`motion.ts` for `prefersReducedMotion`/`isLowEnd`/`canTrackPointer`, `useScrollProgress.ts`, `useSpotlight.ts`). A global `prefers-reduced-motion` rule freezes all animation and transitions, so effects that must still show a final state need an explicit fallback.
- **Stack assistant.** A floating panel on every page (`src/components/AssistantWidget.tsx`, mounted in `Layout`). It answers with page links (`pageKeywords` in `src/lib/assistant/keywords.ts`), plan prices and module cards, all copy from `content`. `src/lib/assistant/route.ts` (`answerFor`) routes a message; `checkScope` refuses off-topic or injection text; `matchModules` is the keyword fallback; `parseModelCodes` keeps only catalogue codes from a model reply. The local model (`llm.ts`, `@huggingface/transformers`) loads only after the visitor clicks "Aktifkan AI lokal", needs WebGPU and `site.llmBaseUrl`, and only ever picks module codes. Models are listed in `src/lib/assistant/models.json`; `site.llmModel` picks one (default `gemma-3-270m`, `qwen2.5-0.5b` and `llama-3.2-1b` are the other options). Runtime and model files come only from the R2 bucket at `site.llmBaseUrl` (null until uploaded, which hides the option); remote model hosts are disabled in `llm.ts`. `scripts/llm-assets.mjs [--model key]` prepares the files and prints the `wrangler r2` upload commands. Nothing from that folder is in `dist/`, so the forbidden-term scan does not see it. Avoid key names that contain a forbidden substring: the scan is case-insensitive over the built JS.
- **Layout shell.** `src/components/Layout.tsx` wraps every page: `LangProvider`, glyph background, header, `<main key={pathname}>`, footer, WhatsApp button and consent banner. Analytics (`src/lib/analytics.ts`) only runs after the visitor accepts the banner and `VITE_GA_ID` is set.

## Gotchas

- `ssgOptions.script` in `vite.config.ts` must stay `'defer'`; `'async'` made client-side navigation fall back to full page loads.
- Use `translate`/`rotate` (not `transform`) for hover or tilt effects on elements that also run a reveal or float animation, or the animation's fill overrides them.
- Grid children that contain nowrap content (the tools marquee) need `min-w-0`, or a single-column layout widens the whole page.
- Cut-out images (the mascots in `assets/`) are transparent WebP; place them straight on the page with the `.mascot-glow` / `.mascot-shadow` helpers rather than in a box.

## Rules for this repo

- A confidential client's name and the other forbidden terms (listed in the plan's Global Constraints) must not appear in `src/`, `public/`, `assets/`, `index.html`, `supabase/`, `dist/`, alt text, filenames, meta tags, commit messages or PR text. Extra terms go in the untracked `.confidential-terms`. Run `npm run check:confidential` before publishing. No invented numbers, testimonials or client logos.
- Prices are three start-from tiers (`priceFrom`: Rp 499rb, Rp 1,999jt, Rp 3,999jt) and live in the content files, the same for every sector; visitors reach TAKTIS by WhatsApp (no email address shown). `bookingUrl` and `formUrl` render nothing while `null`.
- Never push to or merge into `main`; work on a branch and open a PR. Production deploys (`--branch main`) are done only when the owner asks.
- Brand colours, fonts and radii are fixed by `docs/superpowers/plans/2026-12-05-taktis-website-plan.md` (Global Constraints) and `src/styles/tokens`; the matching tests fail if they drift.
