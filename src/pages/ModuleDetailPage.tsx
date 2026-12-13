import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { CtaBar } from '../components/CtaBar';
import { ArrowLeftIcon, CheckIcon } from '../components/Icons';
import { DemoScroller } from '../components/DemoScroller';
import { ModuleIcon, ModuleMiniDashboard } from '../components/ModuleMiniDashboard';
import { MODULE_CODES, MODULE_DEMOS_EN, MODULE_DEMOS_ID, type ModuleCode } from '../data/moduleDemos';
import { useContent, useLang } from '../i18n';
import { triggerRouteMorph } from '../lib/morph';
import { Head } from '../seo/Head';

/** Width at which the demo dashboards show their full layout without squeezing or cutting text. */
const DEMO_MIN_WIDTH = 560;

/** Detail page for core TAKTIS modules (/layanan/01..07) with quick-switch pills and interactive preview. */
export function ModuleDetailPage({ code }: { code: ModuleCode }) {
  const { lang } = useLang();
  const isEN = lang === 'en';
  const c = useContent();
  const navigate = useNavigate();
  const detailCardRef = useRef<HTMLDivElement>(null);

  const modId = MODULE_DEMOS_ID[code];
  const modEn = MODULE_DEMOS_EN[code];
  const contentMod = c.modules.find((m) => m.code === code) ?? c.modules[0];

  const mTitle = isEN ? modEn.title : modId.title;
  const mSubtitle = isEN ? modEn.subtitle : modId.subtitle;
  const mFeatures = isEN ? modEn.features : modId.features;

  return (
    <>
      <Head page={`modul-${code}`} />
      <section className="panel-enter py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <button
            type="button"
            onClick={() =>
              void triggerRouteMorph({
                sourceEl: detailCardRef.current,
                targetKey: `module-${code}`,
                to: '/layanan',
                navigate,
              })
            }
            className="mb-6 inline-flex min-h-[44px] items-center gap-2 text-sm text-muted hover-text"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            {isEN ? 'Back to all modules' : 'Kembali ke semua modul'}
          </button>

          <div className="mb-8 flex flex-wrap gap-2">
            {MODULE_CODES.map((mc) => {
              const title = isEN ? MODULE_DEMOS_EN[mc].title : MODULE_DEMOS_ID[mc].title;
              const active = mc === code;
              return (
                <button
                  key={mc}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => {
                    if (active) return;
                    // The module card morphs in place into the chosen module's card.
                    void triggerRouteMorph({
                      sourceEl: detailCardRef.current,
                      targetKey: `module-${mc}`,
                      to: `/layanan/${mc}`,
                      navigate,
                    });
                  }}
                  className={`module-switch-btn btn-tactile rounded-full px-3 py-1.5 font-mono text-xs transition-colors ${
                    active ? 'bg-accent font-semibold text-accentForeground' : 'bg-surfaceTint text-muted hover-text'
                  }`}
                >
                  {mc} · {title}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 space-y-6 lg:col-span-5">
              <div
                ref={detailCardRef}
                data-morph-target={`module-${code}`}
                className="surface-card outer-squircle space-y-3 p-7 shadow-elevated"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="rounded bg-surfaceTint px-2 py-0.5 font-mono text-xs font-semibold"
                    style={{ color: contentMod.color }}
                  >
                    {isEN ? 'Module' : 'Modul'} {code}
                  </span>
                  <span className="text-muted">
                    <ModuleIcon code={code} className="h-4 w-4" />
                  </span>
                </div>
                <h1
                  data-morph-title
                  className="text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-foreground sm:text-3xl"
                >
                  {mTitle}
                </h1>
                <p className="text-balance text-sm leading-relaxed text-bodyText sm:text-base">{mSubtitle}</p>
              </div>

              <ul className="space-y-3 px-1">
                {mFeatures.map((f) => (
                  <li key={f} className="flex gap-3 text-sm leading-relaxed text-foreground sm:text-base">
                    <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-accentHover" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  data-page-cta
                  data-morph-cta="konsultasi-cta"
                  onClick={(e) =>
                    void triggerRouteMorph({
                      sourceEl: e.currentTarget,
                      targetKey: 'konsultasi-cta',
                      to: '/kontak',
                      navigate,
                    })
                  }
                  className="btn-tactile hover-accent inline-flex min-h-[44px] items-center justify-center rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-accentForeground shadow-ambient"
                >
                  <span data-morph-title>{isEN ? 'Consult on this module' : 'Konsultasi modul ini'}</span>
                </button>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <div
                id="module-demo-root"
                data-mod-root={code}
                className="surface-card outer-squircle p-4 shadow-elevated sm:p-6"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-1">
                  <div>
                    <h2 className="text-sm font-semibold text-foreground">
                      {isEN ? 'Interactive Demo' : 'Demo Interaktif'} — {mTitle}
                    </h2>
                    <p className="text-xs text-muted">
                      {isEN
                        ? 'Interactive sample data to explore the core workflow'
                        : 'Data contoh interaktif untuk melihat alur kerja utama'}
                    </p>
                  </div>
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono text-[11px]"
                    style={{ background: 'var(--status-sync-bg)', color: 'var(--status-sync-fg)' }}
                  >
                    Live Preview
                  </span>
                </div>
                <DemoScroller
                  minWidth={DEMO_MIN_WIDTH}
                  hint={isEN ? 'Swipe to see the whole demo' : 'Geser untuk melihat seluruh demo'}
                >
                  <ModuleMiniDashboard code={code} />
                </DemoScroller>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CtaBar />
    </>
  );
}
