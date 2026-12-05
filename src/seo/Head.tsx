import { Head as Helmet } from 'vite-react-ssg';
import { useContent } from '../i18n';
import { pages, type PageId } from '../lib/pages';
import { site } from '../site.config';
import { buildJsonLd } from './jsonld';

export function Head({ page }: { page: PageId }) {
  const content = useContent();
  const { title, description } = page === 'beranda' ? content.seo : content.seo.pages[page];
  const url = `${site.url}${pages.find((p) => p.id === page)!.path}`;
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
