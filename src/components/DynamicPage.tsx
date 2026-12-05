import { useEffect, useState, type ReactNode } from 'react';
import { useLang } from '../i18n';
import type { PuckPageData, PuckPageSlug } from '../puck/defaults';
import { RenderPuckBlocks } from '../puck/render';

type ApiPageResponse = {
  ok?: boolean;
  page?: { puck_data?: PuckPageData } | null;
};

export function DynamicPage({ slug, fallback }: { slug: PuckPageSlug; fallback: ReactNode }) {
  const { lang } = useLang();
  const [override, setOverride] = useState<PuckPageData | null>(null);

  useEffect(() => {
    if (typeof fetch !== 'function') return;
    const ctrl = new AbortController();
    setOverride(null);
    fetch(`/api/pages?slug=${encodeURIComponent(slug)}&lang=${lang}`, { signal: ctrl.signal })
      .then((res) => (res && res.ok ? (res.json() as Promise<ApiPageResponse>) : null))
      .then((data) => {
        if (data?.ok && data.page?.puck_data && Array.isArray(data.page.puck_data.content) && data.page.puck_data.content.length > 0) {
          setOverride(data.page.puck_data);
        }
      })
      .catch(() => {
        // Keep static SSG fallback if D1 or network is unavailable.
      });
    return () => ctrl.abort();
  }, [slug, lang]);

  if (override) return <RenderPuckBlocks data={override} />;
  return <>{fallback}</>;
}
