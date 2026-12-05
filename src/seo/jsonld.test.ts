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
});
