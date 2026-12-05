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
  if (!html.includes(faq)) problems.push('first FAQ question not in pre-rendered HTML');
  if (!html.includes(h1)) problems.push('H1 text not in pre-rendered HTML');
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

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dist = process.argv[2] ?? 'dist';
  const src = readFileSync('src/content.ts', 'utf8');
  const h1 = src.match(/hero:\s*{[^}]*?title:\s*'([^']*)'/s)?.[1];
  const faq = src.match(/faq:\s*\[\s*{\s*q:\s*'([^']*)'/s)?.[1];
  if (!h1 || !faq) {
    console.error('check-build: could not read H1/FAQ text from src/content.ts');
    process.exit(1);
  }
  const local = existsSync('.confidential-terms')
    ? readFileSync('.confidential-terms', 'utf8').split(/\r?\n/).map((t) => t.trim()).filter(Boolean)
    : [];
  const problems = checkBuild(dist, { h1, faq, terms: ['PPIC', 'slab', 'GRP', ...local], wholeWord: ['SAP'] });
  if (problems.length) {
    console.error('check-build failed:\n- ' + [...new Set(problems)].join('\n- '));
    process.exit(1);
  }
  console.log('check-build: ok');
}
