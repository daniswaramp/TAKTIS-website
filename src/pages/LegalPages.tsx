import { Link } from 'react-router-dom';
import { useConsentBanner } from '../components/ConsentBanner';
import { ArrowLeftIcon } from '../components/Icons';
import { useContent } from '../i18n';
import type { LegalPageId } from '../lib/pages';
import { Head } from '../seo/Head';

export function LegalPage({ docId }: { docId: LegalPageId }) {
  const c = useContent();
  const { openBanner } = useConsentBanner();
  const doc = c.legal[docId];

  return (
    <>
      <Head page={docId} />
      <section className="panel-enter py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <Link
            to="/"
            viewTransition
            className="mb-6 inline-flex min-h-[44px] items-center gap-2 text-sm text-muted hover-text"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            {c.legal.backHome}
          </Link>

          <div className="mb-12 space-y-3">
            <h1 className="text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-5xl">
              {doc.title}
            </h1>
            <p className="text-base leading-relaxed text-bodyText sm:text-lg">{doc.subtitle}</p>
          </div>

          <div className="space-y-10">
            {doc.sections.map((sec) => (
              <div key={sec.heading} className="space-y-3">
                <h2 className="text-xl font-semibold text-foreground">{sec.heading}</h2>
                <p className="text-base leading-relaxed text-bodyText">{sec.body}</p>
              </div>
            ))}
          </div>

          {docId === 'cookie' && (
            <div className="pt-8">
              <button
                type="button"
                onClick={openBanner}
                className="btn-tactile hover-accent inline-flex min-h-[44px] items-center justify-center rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-accentForeground shadow-ambient"
              >
                {c.legal.reopenCookieBtn}
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
