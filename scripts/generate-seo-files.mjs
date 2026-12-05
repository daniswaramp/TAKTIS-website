import { readFileSync, writeFileSync } from 'node:fs';

const url = readFileSync('src/site.config.ts', 'utf8').match(/url:\s*'([^']+)'/)?.[1];
if (!url) {
  console.error('generate-seo-files: site url not found in src/site.config.ts');
  process.exit(1);
}
const paths = [...readFileSync('src/lib/pages.ts', 'utf8').matchAll(/path:\s*'([^']+)'/g)].map((m) => m[1]);
if (!paths.length) {
  console.error('generate-seo-files: no page paths found in src/lib/pages.ts');
  process.exit(1);
}
const today = new Date().toISOString().slice(0, 10);
const entries = paths.map((p) => `  <url><loc>${url}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n');
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${url}/sitemap.xml\n`);
console.log(`generate-seo-files: wrote sitemap.xml (${paths.length} pages) and robots.txt for ${url}`);

// vite-react-ssg puts the Head tags before the static charset; browsers want it in the first 1024 bytes.
for (const p of paths) {
  const file = `dist/${p === '/' ? 'index' : p.slice(1)}.html`;
  const html = readFileSync(file, 'utf8');
  const charset = html.match(/<meta charset="[^"]*">/)?.[0];
  if (charset) writeFileSync(file, html.replace(charset, '').replace('<head>', `<head>${charset}`));
}
