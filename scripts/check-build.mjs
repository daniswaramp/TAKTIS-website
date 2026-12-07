import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const attr = (html, re) => html.match(re)?.[1] ?? '';

/** Returns a list of problems; empty means the build is good. */
export function checkBuild(dist, { h1, faq, terms = [], wholeWord = [] }) {
  const problems = [];
  const file = join(dist, 'index.html');
  if (!existsSync(file)) return ['index.html missing'];
  const html = readFileSync(file, 'utf8');
  if (!/<html[^>]*\blang="id"/.test(html)) problems.push('html lang is not "id"');
  const cs = html.indexOf('<meta charset');
  if (cs < 0 || cs > 1000) problems.push('meta charset missing or beyond the first 1000 bytes');
  const title = attr(html, /<title[^>]*>([^<]*)<\/title>/);
  if (title.length < 30 || title.length > 65) problems.push(`title length ${title.length} not in 30-65`);
  const desc = attr(html, /<meta[^>]*name="description"[^>]*content="([^"]*)"/);
  if (desc.length < 120 || desc.length > 165) problems.push(`description length ${desc.length} not in 120-165`);
  if (!/<link[^>]*rel="canonical"[^>]*href="[^"]+"/.test(html)) problems.push('canonical link missing');
  if (!/property="og:title"/.test(html)) problems.push('og:title missing');
  if (!/property="og:image"/.test(html)) problems.push('og:image missing');
  if (!/application\/ld\+json/.test(html)) problems.push('JSON-LD missing');
  if (faq && !html.includes(faq)) problems.push('first FAQ question not in pre-rendered HTML');
  if (h1 && !html.includes(h1)) problems.push('H1 text not in pre-rendered HTML');
  for (const f of ['sitemap.xml', 'robots.txt']) if (!existsSync(join(dist, f))) problems.push(`${f} missing`);

  const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
  for (const f of walk(dist)) {
    if (!/\.(html|xml|txt|js|css|svg|json|webmanifest)$/.test(f)) continue;
    const text = readFileSync(f, 'utf8');
    const lower = text.toLowerCase();
    for (const t of terms) if (lower.includes(t.toLowerCase())) problems.push(`forbidden term in ${f}`);
    for (const t of wholeWord) if (new RegExp(`\\b${t}\\b`, 'i').test(text)) problems.push(`forbidden term in ${f}`);
  }
  return problems;
}

/** The site is several pages; each one is pre-rendered to its own HTML file (/ -> index.html, /paket -> paket.html). */
export function checkPages(dist, { siteUrl, pages }) {
  const problems = [];
  const titles = new Map();
  const descs = new Map();
  for (const { path, contains = [] } of pages) {
    const name = path === '/' ? 'index.html' : `${path.slice(1)}.html`;
    const file = join(dist, name);
    if (!existsSync(file)) {
      problems.push(`${name} missing for page ${path}`);
      continue;
    }
    const html = readFileSync(file, 'utf8');
    if (!/<html[^>]*\blang="id"/.test(html)) problems.push(`${name}: html lang is not "id"`);
    const title = attr(html, /<title[^>]*>([^<]*)<\/title>/);
    if (title.length < 30 || title.length > 65) problems.push(`${name}: title length ${title.length} not in 30-65`);
    const desc = attr(html, /<meta[^>]*name="description"[^>]*content="([^"]*)"/);
    if (desc.length < 120 || desc.length > 165) problems.push(`${name}: description length ${desc.length} not in 120-165`);
    if (attr(html, /<link[^>]*rel="canonical"[^>]*href="([^"]+)"/) !== `${siteUrl}${path}`) problems.push(`${name}: canonical is not ${siteUrl}${path}`);
    const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
    if (h1s !== 1) problems.push(`${name}: ${h1s} h1 elements, expected 1`);
    for (const text of contains) if (!html.includes(text)) problems.push(`${name}: expected text missing: ${text}`);
    if (titles.has(title)) problems.push(`${name}: title duplicates ${titles.get(title)}`);
    else titles.set(title, name);
    if (descs.has(desc)) problems.push(`${name}: description duplicates ${descs.get(desc)}`);
    else descs.set(desc, name);
  }
  return problems;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dist = process.argv[2] ?? 'dist';
  const src = readFileSync('src/content.ts', 'utf8');
  const h1 = src.match(/hero:\s*{[^}]*?title:\s*'([^']*)'/s)?.[1];
  const faq = src.match(/faq:\s*\[\s*{\s*q:\s*'([^']*)'/s)?.[1];
  const siteUrl = readFileSync('src/site.config.ts', 'utf8').match(/url:\s*'([^']+)'/)?.[1];
  const paths = [...readFileSync('src/lib/pages.ts', 'utf8').matchAll(/path:\s*'([^']+)'/g)].map((m) => m[1]);
  if (!h1 || !faq || !siteUrl || !paths.length) {
    console.error('check-build: could not read H1/FAQ text, site url or page list from src');
    process.exit(1);
  }
  const local = existsSync('.confidential-terms')
    ? readFileSync('.confidential-terms', 'utf8').split(/\r?\n/).map((t) => t.trim()).filter(Boolean)
    : [];
  const problems = [
    ...checkBuild(dist, { h1, terms: ['PPIC', 'slab', 'GRP', ...local], wholeWord: ['SAP'] }),
    ...checkPages(dist, {
      siteUrl,
      pages: paths.map((path) => ({ path, contains: path === '/paket' ? [faq] : path === '/' ? [h1] : [] })),
    }),
  ];
  if (!existsSync(join(dist, '404.html'))) problems.push('404.html missing');
  const sitemap = existsSync(join(dist, 'sitemap.xml')) ? readFileSync(join(dist, 'sitemap.xml'), 'utf8') : '';
  for (const p of paths) if (!sitemap.includes(`<loc>${siteUrl}${p}</loc>`)) problems.push(`sitemap.xml does not list ${p}`);
  if (problems.length) {
    console.error('check-build failed:\n- ' + [...new Set(problems)].join('\n- '));
    process.exit(1);
  }
  console.log('check-build: ok');
}
