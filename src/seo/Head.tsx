import { Head as Helmet } from 'vite-react-ssg';
import { useContent } from '../i18n';
import {
  legalPages,
  modulePages,
  pages,
  sectorPages,
  type AnyPageId,
  type LegalPageId,
  type ModulePageId,
  type PageId,
  type SectorId,
} from '../lib/pages';
import { site } from '../site.config';
import { buildJsonLd } from './jsonld';

function resolveSeo(content: ReturnType<typeof useContent>, page: AnyPageId): { title: string; description: string; path: string } {
  const moduleMeta = modulePages.find((m) => m.id === page);
  if (moduleMeta) {
    const modSeo = content.seo.modules?.[page as ModulePageId];
    return {
      title: modSeo?.title ?? content.seo.title,
      description: modSeo?.description ?? content.seo.description,
      path: moduleMeta.path,
    };
  }

  const sectorMeta = sectorPages.find((s) => s.id === page);
  if (sectorMeta) {
    const sector = content.sectors.find((s) => s.id === (page as SectorId));
    if (sector) {
      return { title: sector.seo.title, description: sector.seo.description, path: sectorMeta.path };
    }
  }

  const legalMeta = legalPages.find((l) => l.id === page);
  if (legalMeta) {
    const doc = content.legal[page as LegalPageId];
    return { title: doc.seo.title, description: doc.seo.description, path: legalMeta.path };
  }

  const mainMeta = pages.find((p) => p.id === page);
  const path = mainMeta?.path ?? '/';
  if (page === 'beranda') {
    return { title: content.seo.title, description: content.seo.description, path };
  }
  const pageSeo = content.seo.pages[page as Exclude<PageId, 'beranda'>];
  return {
    title: pageSeo?.title ?? content.seo.title,
    description: pageSeo?.description ?? content.seo.description,
    path,
  };
}

export function Head({ page }: { page: AnyPageId }) {
  const content = useContent();
  const { title, description, path } = resolveSeo(content, page);
  const url = `${site.url}${path}`;
  const image = `${site.url}/og.png`;
  const json = JSON.stringify(buildJsonLd(content, page)).replace(/</g, '\\u003c');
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
