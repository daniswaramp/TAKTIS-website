import { content as defaultContent, type Content } from '../content';
import type { AnyPageId } from '../lib/pages';
import { site } from '../site.config';

// Plans and FAQ markup belongs on the page that shows them (Paket). Without a page: everything.
export function buildJsonLd(content: Content = defaultContent, page?: AnyPageId): object[] {
  const provider = { '@type': 'Organization', name: site.name, url: site.url };
  const showPlans = page === undefined || page === 'paket';
  return [
    {
      '@context': 'https://schema.org',
      ...provider,
      description: content.seo.description,
      logo: `${site.url}/favicon.svg`,
      areaServed: 'ID',
      inLanguage: 'id',
    },
    ...(showPlans
      ? [
          ...content.plans.map((p) => ({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: `${site.name} ${p.name}`,
            description: p.forWho,
            provider,
            areaServed: 'ID',
            offers: { '@type': 'Offer', priceCurrency: 'IDR', description: `${p.priceFrom} ${p.priceNote}` },
          })),
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: content.faq.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          },
        ]
      : []),
  ];
}
