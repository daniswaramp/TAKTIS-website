import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLang } from '../i18n';
import type { PuckPageData } from '../puck/defaults';
import { RenderPuckBlocks } from '../puck/render';

export function CustomPage() {
  const { '*': rawPath = '' } = useParams();
  const slug = rawPath.replace(/^\/+|\/+$/g, '').toLowerCase();
  const { lang } = useLang();
  const [data, setData] = useState<PuckPageData | null>(null);
  const [status, setStatus] = useState<'loading' | 'found' | 'missing'>('loading');

  useEffect(() => {
    if (!slug || typeof fetch !== 'function') {
      setStatus('missing');
      return;
    }
    const ctrl = new AbortController();
    setStatus('loading');
    fetch(`/api/pages?slug=${encodeURIComponent(slug)}&lang=${lang}`, { signal: ctrl.signal })
      .then((res) => (res && res.ok ? (res.json() as Promise<{ ok?: boolean; page?: { puck_data?: PuckPageData } | null }>) : null))
      .then((json) => {
        if (json?.ok && json.page?.puck_data) {
          setData(json.page.puck_data);
          setStatus('found');
        } else {
          setStatus('missing');
        }
      })
      .catch(() => setStatus('missing'));
    return () => ctrl.abort();
  }, [slug, lang]);

  if (status === 'loading') {
    return <div className="mx-auto max-w-4xl px-4 py-20 text-center font-sans text-sm text-body">Memuat halaman...</div>;
  }

  if (status === 'found' && data) {
    return <RenderPuckBlocks data={data} />;
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center">
      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-logo-teal">404</p>
      <h1 className="mt-2 text-3xl">Halaman tidak ditemukan</h1>
      <p className="mt-3 font-sans text-body">Halaman ini belum dibuat di TAKTIS Studio atau tautannya sudah berubah.</p>
      <Link to="/" className="mt-6 inline-flex rounded-g2-sm bg-logo-teal px-5 py-3 font-sans text-sm font-bold text-white">
        Kembali ke Beranda
      </Link>
    </section>
  );
}
