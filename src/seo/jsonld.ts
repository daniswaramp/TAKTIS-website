import { content as defaultContent, type Content } from '../content';
import type { PageId } from '../lib/pages';
import type { SectorId } from '../lib/sectorIds';
import { site } from '../site.config';

// Plans and FAQ markup belongs on the page that shows them (Paket). Without a page: everything.
export function buildJsonLd(content: Content = defaultContent, page?: PageId, sector?: SectorId): object[] {
  const provider = { '@type': 'Organization', name: site.name, url: site.url };
  const showPlans = page === undefined || page === 'paket';
  const sectorItem = sector ? content.sectors.find((s) => s.id === sector) : undefined;
  return [
    {
      '@context': 'https://schema.org',
      ...provider,
      description: content.seo.description,
      logo: `${site.url}/favicon.svg`,
      areaServed: 'ID',
      inLanguage: 'id',
    },
    ...(sectorItem
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: content.ui.nav[0], item: `${site.url}/` },
              { '@type': 'ListItem', position: 2, name: content.ui.nav[2], item: `${site.url}/solusi` },
              { '@type': 'ListItem', position: 3, name: sectorItem.name, item: `${site.url}/solusi/${sectorItem.id}` },
            ],
          },
        ]
      : []),
    ...(showPlans
      ? [
          ...content.plans.map((p) => ({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: `${site.name} ${p.name}`,
            description: p.forWho,
            provider,
            areaServed: 'ID',
            offers: { '@type': 'Offer', priceCurrency: 'IDR', description: p.priceFrom },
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
