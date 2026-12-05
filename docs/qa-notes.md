# QA notes (results only)

Date: 2026-12-06 · Build: `npm run build` from branch `feat/react-site`.

| Gate | Result |
|---|---|
| `npm test` | 37 component/lib tests and 18 script tests pass |
| `npm run build` | passes, including `check-build` (lang, title, description, canonical, OG, JSON-LD, H1 and first FAQ text in pre-rendered HTML, sitemap, robots, charset, no forbidden terms) |
| `npm run check:confidential` | clean except `README.md`, rewritten in the deploy task |
| Lighthouse mobile (`vite preview`, local) | Accessibility 100 · Best Practices 100 · SEO 100 |
| LCP / CLS (local trace, no throttling) | 143 ms / 0.00 |
| Branch history scan (`origin/main..HEAD`) | no confidential client name in commit messages or changed files |

## Fixed during the gates
- Teal text and white-on-teal buttons failed contrast (3.4 to 3.7:1) with Accent Teal `#0D9488`. Text and primary button fills now use Logo Teal `#1C737F`; Accent Teal stays for the focus ring.
- Plan buttons had an `aria-label` that did not contain the visible text; the label is now the visible text.
- The charset tag landed after the head tags; the SEO script moves it to the top of `<head>`, and `check-build` enforces it.

## Not covered
- Lighthouse performance score (the tool used excludes it) and any run against the deployed preview URL.
- Manual Tab-through. Keyboard operation of the menu, FAQ and consent banner is covered by unit tests and a global `:focus-visible` ring, not by a person tabbing through the live page.
- Lighthouse "llms.txt" suggestion (not a requirement here).
- Matches in the scan of changed files are the guard scripts' own default term lists and a hash fragment in `package-lock.json`.
