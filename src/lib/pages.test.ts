import { describe, expect, it } from 'vitest';
import { content } from '../content';
import { contentEn } from '../content.en';
import { legalPages, pages, sectorPages } from './pages';

describe('pages', () => {
  it('has seven main pages with unique paths, home first', () => {
    expect(pages.map((p) => p.path)).toEqual([
      '/',
      '/layanan',
      '/solusi',
      '/paket',
      '/studi-kasus',
      '/tentang',
      '/kontak',
    ]);
    expect(new Set(pages.map((p) => p.id)).size).toBe(pages.length);
  });

  it('has 8 unique sector paths and 4 legal paths', () => {
    expect(sectorPages).toHaveLength(8);
    expect(legalPages).toHaveLength(4);
    const allPaths = [...pages, ...sectorPages, ...legalPages].map((p) => p.path);
    expect(new Set(allPaths).size).toBe(allPaths.length);
  });

  it.each([
    ['Indonesian', content],
    ['English', contentEn],
  ])('%s has a nav label and SEO text for every page', (_n, c) => {
    expect(c.ui.nav).toHaveLength(pages.length);
    c.ui.nav.forEach((label) => expect(label.length).toBeGreaterThan(0));
    pages
      .filter((p) => p.id !== 'beranda')
      .forEach((p) => {
        const seo = c.seo.pages[p.id as keyof typeof c.seo.pages];
        expect(seo.title.length).toBeGreaterThan(0);
        expect(seo.description.length).toBeGreaterThan(0);
      });
  });

  it('keeps all Indonesian titles and descriptions within search-result lengths and unique', () => {
    const all = [
      content.seo,
      ...Object.values(content.seo.pages),
      ...content.sectors.map((s) => s.seo),
      content.legal.privasi.seo,
      content.legal.syarat.seo,
      content.legal.cookie.seo,
      content.legal['hapus-data'].seo,
    ];
    all.forEach((s) => {
      expect(s.title.length, `Title "${s.title}" len=${s.title.length}`).toBeGreaterThanOrEqual(30);
      expect(s.title.length, `Title "${s.title}" len=${s.title.length}`).toBeLessThanOrEqual(65);
      expect(s.description.length, `Desc "${s.description}" len=${s.description.length}`).toBeGreaterThanOrEqual(120);
      expect(s.description.length, `Desc "${s.description}" len=${s.description.length}`).toBeLessThanOrEqual(165);
    });
    expect(new Set(all.map((s) => s.title)).size).toBe(all.length);
    expect(new Set(all.map((s) => s.description)).size).toBe(all.length);
  });
});
