import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRightIcon, ArrowUpRightIcon, CaretDownIcon } from '../components/Icons';
import { RevealGroup } from '../components/RevealGroup';
import { useContent, useLang } from '../i18n';
import { triggerRouteMorph } from '../lib/morph';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function ServicesPreview() {
  const c = useContent();
  const { lang } = useLang();
  const isEN = lang === 'en';
  const navigate = useNavigate();
  const [selection, setSelection] = useState<{ idx: number; dir: 1 | -1 }>({ idx: 0, dir: 1 });
  const activeIdx = selection.idx;
  const activeMod = c.modules[activeIdx] ?? c.modules[0];
  const s = c.sections.services;

  const listRef = useRef<HTMLDivElement>(null);
  const detailCardRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [rail, setRail] = useState<{ y: number; height: number }>({ y: 0, height: 0 });
  const [ready, setReady] = useState(false);

  const measureRail = useCallback(() => {
    const el = btnRefs.current[activeIdx];
    if (!el) return;
    setRail((prev) => {
      const next = { y: el.offsetTop, height: el.offsetHeight };
      return prev.y === next.y && prev.height === next.height ? prev : next;
    });
  }, [activeIdx]);

  useIsomorphicLayoutEffect(() => {
    measureRail();
  }, [measureRail, c.modules]);

  useEffect(() => {
    if (!ready && rail.height > 0) {
      const raf = requestAnimationFrame(() => setReady(true));
      return () => cancelAnimationFrame(raf);
    }
  }, [ready, rail.height]);

  useEffect(() => {
    const el = listRef.current;
    const ro = typeof ResizeObserver !== 'undefined' && el ? new ResizeObserver(measureRail) : null;
    if (ro && el) ro.observe(el);
    window.addEventListener('resize', measureRail, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measureRail);
    };
  }, [measureRail]);

  const demoLabel = isEN ? 'View module demo' : 'Lihat demo modul';

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-12 text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-foreground sm:text-3xl">
          {s.homeTitle}
        </h2>

        {/* Mobile Accordion (< 768px) */}
        <div id="home-modules-accordion" className="space-y-2.5 md:hidden">
          {c.modules.map((mod, idx) => {
            const active = idx === activeIdx;
            return (
              <div
                key={mod.code}
                className="surface-card overflow-hidden rounded-2xl shadow-ambient transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={active}
                  onClick={() => setSelection({ idx, dir: idx >= activeIdx ? 1 : -1 })}
                  className="home-module-acc-btn flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="shrink-0 font-mono text-xs font-medium tabular-nums" style={{ color: mod.color }}>
                      {mod.code}
                    </span>
                    <span data-morph-title className="truncate text-base font-medium text-foreground">
                      {mod.title}
                    </span>
                  </span>
                  <CaretDownIcon
                    className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                      active ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div className="faq-accordion-grid" data-open={active}>
                  <div className="faq-accordion-inner px-4 pb-4 pt-1">
                    <p className="mb-4 text-sm leading-relaxed text-bodyText">{mod.summary}</p>
                    <div className="flex flex-wrap items-center gap-4">
                      <Link
                        to={`/layanan/${mod.code}`}
                        onClick={(e) => {
                          e.preventDefault();
                          void triggerRouteMorph({
                            sourceEl:
                              (e.currentTarget.closest('.surface-card') as HTMLElement | null) ??
                              e.currentTarget,
                            targetKey: `module-${mod.code}`,
                            to: `/layanan/${mod.code}`,
                            navigate,
                          });
                        }}
                        className="btn-tactile hover-accent inline-flex min-h-[40px] items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accentForeground shadow-ambient"
                      >
                        {demoLabel}
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        to="/kontak"
                        data-morph-cta="konsultasi-cta"
                        data-morph-title
                        onClick={(e) => {
                          e.preventDefault();
                          void triggerRouteMorph({
                            sourceEl: e.currentTarget,
                            targetKey: 'konsultasi-cta',
                            to: '/kontak',
                            navigate,
                          });
                        }}
                        className="btn-tactile inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-accent transition-colors hover-text"
                      >
                        {s.askModule}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Split List + Detail (>= 768px) */}
        <div className="hidden items-start gap-8 md:grid md:grid-cols-12 md:gap-12">
          <div ref={listRef} className="relative space-y-1 md:col-span-5" role="tablist" aria-label={s.homeTitle}>
            <div
              className={`tab-rail-indicator ${ready ? '' : 'is-instant'}`}
              aria-hidden="true"
              style={{
                opacity: rail.height > 0 ? 1 : 0,
                height: rail.height ? `${rail.height}px` : undefined,
                transform: `translate3d(0, ${rail.y}px, 0)`,
              }}
            />
            {c.modules.map((mod, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={mod.code}
                  ref={(el) => {
                    btnRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelection({ idx, dir: idx >= activeIdx ? 1 : -1 })}
                  className={`btn-tactile relative z-10 flex min-h-[48px] w-full items-center gap-3.5 rounded-xl px-4 py-3 text-left transition-colors ${
                    active ? 'text-foreground' : 'text-muted hover-text'
                  }`}
                >
                  <span className="font-mono text-xs font-medium tabular-nums" style={{ color: mod.color }}>
                    {mod.code}
                  </span>
                  <span className="text-base font-medium">{mod.title}</span>
                </button>
              );
            })}
          </div>

          <div className="md:col-span-7" role="tabpanel">
            <div
              ref={detailCardRef}
              className="surface-card outer-squircle overflow-hidden p-8 shadow-elevated sm:p-10"
            >
              <div
                key={activeMod.code}
                className="swap-enter-y"
                style={{ '--swap-y': `${selection.dir * 8}px` } as CSSProperties}
              >
                <span className="mb-3 block font-mono text-xs font-medium tabular-nums" style={{ color: activeMod.color }}>
                  {s.modulePrefix} {activeMod.code}
                </span>
                <h3 data-morph-title className="mb-4 text-2xl font-semibold text-foreground">
                  {activeMod.title}
                </h3>
                <p className="mb-8 max-w-lg text-base leading-relaxed text-bodyText">{activeMod.summary}</p>
                <div className="flex flex-wrap items-center gap-5">
                  <Link
                    to={`/layanan/${activeMod.code}`}
                    onClick={(e) => {
                      e.preventDefault();
                      void triggerRouteMorph({
                        sourceEl: detailCardRef.current ?? e.currentTarget,
                        targetKey: `module-${activeMod.code}`,
                        to: `/layanan/${activeMod.code}`,
                        navigate,
                      });
                    }}
                    className="btn-tactile hover-accent inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accentForeground shadow-ambient"
                  >
                    {demoLabel}
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/kontak"
                    data-morph-cta="konsultasi-cta"
                    data-morph-title
                    onClick={(e) => {
                      e.preventDefault();
                      void triggerRouteMorph({
                        sourceEl: e.currentTarget,
                        targetKey: 'konsultasi-cta',
                        to: '/kontak',
                        navigate,
                      });
                    }}
                    className="btn-tactile inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-accent transition-colors hover-text"
                  >
                    {s.askModule}
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const c = useContent();
  const { lang } = useLang();
  const isEN = lang === 'en';
  const navigate = useNavigate();
  const s = c.sections.services;

  return (
    <section id="layanan" className="panel-enter py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 max-w-3xl space-y-4">
          <h1 className="text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-5xl">
            {s.title}
          </h1>
          <p className="text-base leading-relaxed text-bodyText sm:text-lg">{s.lede}</p>
        </div>

        <RevealGroup className="mb-20 grid items-stretch gap-x-10 gap-y-8 md:grid-cols-2">
          {c.modules.map((mod, idx) => (
            <Link
              key={mod.code}
              to={`/layanan/${mod.code}`}
              data-morph-target={`module-${mod.code}`}
              onClick={(e) => {
                e.preventDefault();
                void triggerRouteMorph({
                  sourceEl: e.currentTarget,
                  targetKey: `module-${mod.code}`,
                  to: `/layanan/${mod.code}`,
                  navigate,
                });
              }}
              style={{ '--stagger': idx } as CSSProperties}
              className="module-switch-btn reveal-item btn-tactile surface-card outer-squircle hover-surface flex h-full w-full flex-col justify-between p-6 text-left shadow-ambient transition-colors"
            >
              <div className="w-full min-w-0">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="shrink-0 rounded border border-hairline bg-surface px-2 py-0.5 font-mono text-xs font-medium tabular-nums"
                      style={{ color: mod.color }}
                    >
                      {mod.code}
                    </span>
                    <h2 data-morph-title className="text-lg font-semibold text-foreground">
                      {mod.title}
                    </h2>
                  </div>
                  <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-muted" />
                </div>
                <p className="text-sm leading-relaxed text-bodyText sm:text-base">{mod.summary}</p>
              </div>
              <span className="mt-auto block pt-5 font-mono text-xs font-medium" style={{ color: 'var(--check-fg)' }}>
                {isEN ? 'Open interactive demo' : 'Buka demo interaktif'}
              </span>
            </Link>
          ))}
        </RevealGroup>

        <div className="pt-12">
          <h2 className="mb-2 text-2xl font-semibold text-foreground">{s.extensionTitle}</h2>
          <p className="mb-10 text-base text-bodyText">{s.extensionSubtitle}</p>
          <RevealGroup className="grid gap-x-10 gap-y-8 md:grid-cols-3">
            {c.extensionModules.map((mod, idx) => (
              <div
                key={mod.code}
                style={{ '--stagger': idx } as CSSProperties}
                className="reveal-item"
              >
                <div className="mb-2 flex items-center gap-2.5">
                  <span
                    className="rounded border border-hairline bg-surface px-2 py-0.5 font-mono text-xs font-medium tabular-nums"
                    style={{ color: mod.color }}
                  >
                    {mod.code}
                  </span>
                  <h3 className="text-base font-semibold text-foreground">{mod.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-bodyText">{mod.summary}</p>
              </div>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
