import { describe, expect, it } from 'vitest';
import { content } from '../content';
import { site } from '../site.config';
import { buildJsonLd } from './jsonld';

type Node = { '@type': string; url?: string; mainEntity?: unknown[] };

describe('buildJsonLd', () => {
  const nodes = buildJsonLd() as Node[];
  it('lists every FAQ entry', () => {
    const faq = nodes.find((n) => n['@type'] === 'FAQPage')!;
    expect(faq.mainEntity).toHaveLength(content.faq.length);
  });
  it('uses the site url for the organization', () => {
    expect(nodes.find((n) => n['@type'] === 'Organization')!.url).toBe(site.url);
  });
  it('has one Service per plan', () => {
    expect(nodes.filter((n) => n['@type'] === 'Service')).toHaveLength(content.plans.length);
  });
  it('puts plans and FAQ markup only on the page that shows them', () => {
    const types = (page: Parameters<typeof buildJsonLd>[1]) => (buildJsonLd(content, page) as Node[]).map((n) => n['@type']);
    expect(types('paket')).toEqual(expect.arrayContaining(['Organization', 'Service', 'FAQPage']));
    for (const page of ['beranda', 'layanan', 'studi-kasus', 'tentang', 'kontak'] as const) {
      expect(types(page)).toEqual(['Organization']);
    }
  });

  it('adds a breadcrumb for a sector page and no plans or FAQ', () => {
    const t = buildJsonLd(content, 'solusi', 'riset').map((b) => (b as { '@type': string })['@type']);
    expect(t).toContain('BreadcrumbList');
    expect(t).not.toContain('FAQPage');
  });
});
