import { content as defaultContent, type Content } from '../content';
import { site } from '../site.config';

export function buildJsonLd(content: Content = defaultContent): object[] {
  const provider = { '@type': 'Organization', name: site.name, url: site.url };
  return [
    {
      '@context': 'https://schema.org',
      ...provider,
      description: content.seo.description,
      logo: `${site.url}/favicon.svg`,
      areaServed: 'ID',
      inLanguage: 'id',
    },
    ...content.plans.map((p) => ({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `${site.name} ${p.name}`,
      description: p.forWho,
      provider,
      areaServed: 'ID',
      offers: { '@type': 'Offer', priceCurrency: 'IDR', description: p.priceRange },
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
  ];
}
