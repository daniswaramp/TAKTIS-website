import { CheckIcon } from '../components/Icons';
import { ModuleMiniDashboard } from '../components/ModuleMiniDashboard';
import { useContent, useLang } from '../i18n';

export function CaseStudyPreview() {
  const { caseStudy } = useContent();

  return (
    <section className="bg-surfaceTint/70 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl">
          <h2 className="mb-3 text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-foreground sm:text-3xl">
            {caseStudy.title}
          </h2>
          <p className="text-base text-bodyText">{caseStudy.note}</p>
        </div>

        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="mb-5 text-sm font-semibold text-muted">{caseStudy.beforeLabel}</h3>
            <ul className="space-y-4">
              {caseStudy.before.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-bodyText">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-subtleText" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold" style={{ color: 'var(--check-fg)' }}>
              {caseStudy.afterLabel}
            </h3>
            <ul className="space-y-4">
              {caseStudy.after.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-foreground">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-accentHover" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CaseStudy() {
  const { caseStudy } = useContent();
  const { lang } = useLang();
  const isEN = lang === 'en';

  return (
    <section id="studi-kasus" className="panel-enter py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 max-w-3xl space-y-4">
          <h1 className="text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-5xl">
            {caseStudy.title}
          </h1>
          <p className="text-base text-bodyText sm:text-lg">{caseStudy.note}</p>
        </div>

        <div className="mb-16 grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="mb-5 text-sm font-semibold text-muted">{caseStudy.beforeLabel}</h2>
            <ul className="space-y-4">
              {caseStudy.before.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-bodyText">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-subtleText" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-sm font-semibold" style={{ color: 'var(--check-fg)' }}>
              {caseStudy.afterLabel}
            </h2>
            <ul className="space-y-4">
              {caseStudy.after.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-foreground">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-accentHover" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto max-w-2xl">
          <h2 className="mb-2 text-center text-xl font-semibold text-foreground">
            {isEN ? 'Sample Module 01 — Warehouse & Inventory' : 'Contoh modul 01 — Gudang & Stok'}
          </h2>
          <p className="mx-auto mb-6 max-w-xl text-balance text-center text-sm text-muted">
            {isEN
              ? 'Try filtering by supplier or adjusting stock counts to see the warehouse health ratio.'
              : 'Coba filter supplier atau ubah jumlah stok untuk melihat rasio kesehatan gudang.'}
          </p>
          <div id="studi-kasus-demo-root" className="surface-card outer-squircle p-5 shadow-elevated sm:p-6">
            <ModuleMiniDashboard code="01" />
          </div>
        </div>
      </div>
    </section>
  );
}
