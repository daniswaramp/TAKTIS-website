import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkBuild, checkPages } from './check-build.mjs';

const title = 'TAKTIS | Otomasi dan Solusi IT untuk UMKM';
const desc = 'TAKTIS membantu UMKM dan solopreneur di Indonesia mengotomasi pekerjaan berulang dengan sistem sederhana: stok, pesanan, konten, pelanggan, dan chatbot.';
const good = `<!doctype html><html lang="id"><head><meta charset="UTF-8"><title>${title}</title>
<meta name="description" content="${desc}"><link rel="canonical" href="https://x.example/">
<meta property="og:title" content="t"><meta property="og:image" content="https://x.example/og.png">
<script type="application/ld+json">{}</script></head><body><h1>Kerja lebih sedikit</h1><button>Apakah saya perlu paham teknologi?</button></body></html>`;
const input = { h1: 'Kerja lebih sedikit', faq: 'Apakah saya perlu paham teknologi?', terms: ['rahasia'] };

function dist(html, extra = {}) {
  const d = mkdtempSync(join(tmpdir(), 'dist-'));
  writeFileSync(join(d, 'index.html'), html);
  if (extra.sitemap !== false) writeFileSync(join(d, 'sitemap.xml'), '<urlset/>');
  if (extra.robots !== false) writeFileSync(join(d, 'robots.txt'), 'User-agent: *');
  return d;
}

test('passes a complete build', () => {
  const d = dist(good);
  assert.deepEqual(checkBuild(d, input), []);
  rmSync(d, { recursive: true });
});

for (const [name, html] of [
  ['html lang', good.replace('lang="id"', 'lang="en"')],
  ['title length', good.replace(title, 'Pendek')],
  ['description length', good.replace(desc, 'terlalu pendek')],
  ['canonical', good.replace(/<link rel="canonical"[^>]*>/, '')],
  ['og:title', good.replace(/<meta property="og:title"[^>]*>/, '')],
  ['og:image', good.replace(/<meta property="og:image"[^>]*>/, '')],
  ['json-ld', good.replace(/<script type="application\/ld\+json">.*?<\/script>/, '')],
  ['faq text', good.replace(input.faq, 'x')],
  ['h1 text', good.replace(input.h1, 'x')],
  ['charset near top', good.replace('<meta charset="UTF-8">', '').replace('<h1>', '<!--' + 'x'.repeat(1100) + '--><meta charset="UTF-8"><h1>')],
  ['forbidden term', good.replace('</body>', '<p>ada rahasia</p></body>')],
]) {
  test(`fails when ${name} is missing`, () => {
    const d = dist(html);
    assert.ok(checkBuild(d, input).length > 0);
    rmSync(d, { recursive: true });
  });
}

test('fails without sitemap or robots', () => {
  const d = dist(good, { sitemap: false, robots: false });
  assert.equal(checkBuild(d, input).length, 2);
  rmSync(d, { recursive: true });
});

// ---- per-page checks (the site is several pages, each its own HTML file) ----
const siteUrl = 'https://x.example';
const pageHtml = (path, t, d, extra = '') =>
  `<!doctype html><html lang="id"><head><meta charset="UTF-8"><title>${t}</title>
<meta name="description" content="${d}"><link rel="canonical" href="${siteUrl}${path}"></head><body><h1>Judul</h1>${extra}</body></html>`;
const d1 = 'D'.repeat(130);
const d2 = 'E'.repeat(130);
const t1 = 'Judul halaman satu yang cukup panjang untuk SEO';
const t2 = 'Judul halaman dua yang juga cukup panjang SEO';
const spec = { siteUrl, pages: [{ path: '/' }, { path: '/paket', contains: ['Pertanyaan umum'] }] };

function site(files) {
  const d = mkdtempSync(join(tmpdir(), 'pages-'));
  for (const [name, html] of Object.entries(files)) writeFileSync(join(d, name), html);
  return d;
}
const goodSite = () => ({
  'index.html': pageHtml('/', t1, d1),
  'paket.html': pageHtml('/paket', t2, d2, '<p>Pertanyaan umum</p>'),
});

test('checkPages passes when every page has its own file, title, description and canonical', () => {
  const d = site(goodSite());
  assert.deepEqual(checkPages(d, spec), []);
  rmSync(d, { recursive: true });
});

for (const [name, files] of [
  ['page file missing', { 'index.html': goodSite()['index.html'] }],
  ['canonical points elsewhere', { ...goodSite(), 'paket.html': pageHtml('/lain', t2, d2, '<p>Pertanyaan umum</p>') }],
  ['title too short', { ...goodSite(), 'paket.html': pageHtml('/paket', 'Pendek', d2, '<p>Pertanyaan umum</p>') }],
  ['description too short', { ...goodSite(), 'paket.html': pageHtml('/paket', t2, 'pendek', '<p>Pertanyaan umum</p>') }],
  ['title duplicated', { ...goodSite(), 'paket.html': pageHtml('/paket', t1, d2, '<p>Pertanyaan umum</p>') }],
  ['description duplicated', { ...goodSite(), 'paket.html': pageHtml('/paket', t2, d1, '<p>Pertanyaan umum</p>') }],
  ['expected text absent', { ...goodSite(), 'paket.html': pageHtml('/paket', t2, d2) }],
  ['two h1', { ...goodSite(), 'paket.html': pageHtml('/paket', t2, d2, '<p>Pertanyaan umum</p><h1>Dua</h1>') }],
  ['no h1', { ...goodSite(), 'paket.html': pageHtml('/paket', t2, d2, '<p>Pertanyaan umum</p>').replace('<h1>Judul</h1>', '') }],
  ['wrong language', { ...goodSite(), 'paket.html': pageHtml('/paket', t2, d2, '<p>Pertanyaan umum</p>').replace('lang="id"', 'lang="en"') }],
]) {
  test(`checkPages fails when ${name}`, () => {
    const d = site(files);
    assert.ok(checkPages(d, spec).length > 0);
    rmSync(d, { recursive: true });
  });
}
