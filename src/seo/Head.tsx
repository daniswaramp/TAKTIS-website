import { Head as Helmet } from 'vite-react-ssg';
import { useContent } from '../i18n';
import { site } from '../site.config';
import { buildJsonLd } from './jsonld';

export function Head() {
  const content = useContent();
  const { title, description } = content.seo;
  const image = `${site.url}/og.png`;
  const json = JSON.stringify(buildJsonLd(content)).replace(/</g, '\\u003c');
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="theme-color" content="#0C2C49" />
      <link rel="canonical" href={`${site.url}/`} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="id_ID" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={`${site.url}/`} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <script type="application/ld+json">{json}</script>
    </Helmet>
  );
}
