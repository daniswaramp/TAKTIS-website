import { describe, expect, it } from 'vitest';
import { content } from '../content';
import { contentEn } from '../content.en';
import { pages } from './pages';

describe('pages', () => {
  it('has six pages with unique paths, home first', () => {
    expect(pages.map((p) => p.path)).toEqual(['/', '/layanan', '/paket', '/studi-kasus', '/tentang', '/kontak']);
    expect(new Set(pages.map((p) => p.id)).size).toBe(pages.length);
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

  it('keeps Indonesian titles and descriptions within search-result lengths and unique', () => {
    const all = [content.seo, ...Object.values(content.seo.pages)];
    all.forEach((s) => {
      expect(s.title.length).toBeGreaterThanOrEqual(30);
      expect(s.title.length).toBeLessThanOrEqual(65);
      expect(s.description.length).toBeGreaterThanOrEqual(120);
      expect(s.description.length).toBeLessThanOrEqual(165);
    });
    expect(new Set(all.map((s) => s.title)).size).toBe(all.length);
    expect(new Set(all.map((s) => s.description)).size).toBe(all.length);
  });
});
