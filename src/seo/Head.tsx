import { Head as Helmet } from 'vite-react-ssg';
import { useContent } from '../i18n';
import { pages, sectorPages, type PageId } from '../lib/pages';
import type { SectorId } from '../lib/sectorIds';
import { site } from '../site.config';
import { buildJsonLd } from './jsonld';

// A sector page passes its id as well; its title and description come from content.sectors.
export function Head({ page, sector }: { page: PageId; sector?: SectorId }) {
  const content = useContent();
  const sectorItem = sector ? content.sectors.find((s) => s.id === sector) : undefined;
  const { title, description } = sectorItem ? sectorItem.seo : page === 'beranda' ? content.seo : content.seo.pages[page];
  const path = sector ? sectorPages.find((p) => p.id === sector)!.path : pages.find((p) => p.id === page)!.path;
  const url = `${site.url}${path}`;
  const image = `${site.url}/og.png`;
  const json = JSON.stringify(buildJsonLd(content, page, sector)).replace(/</g, '\\u003c');
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="theme-color" content="#0C2C49" />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="id_ID" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <script type="application/ld+json">{json}</script>
    </Helmet>
  );
}
