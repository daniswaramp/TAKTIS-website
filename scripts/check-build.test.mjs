import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkBuild } from './check-build.mjs';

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
