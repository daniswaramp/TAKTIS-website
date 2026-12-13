import { Fragment, useEffect, useState } from 'react';
import { sectorWorkflows } from '../data/sectorWorkflows';
import { useContent, useLang } from '../i18n';
import type { SectorId } from '../lib/pages';

/** Interactive 3-step SVG storyboard workflow for a sector detail page. */
export function SectorWorkflow({ sectorId }: { sectorId: SectorId }) {
  const { lang } = useLang();
  const isEN = lang === 'en';
  const sectors = useContent().sectors;
  const sector = sectors.find((s) => s.id === sectorId) ?? sectors[0];
  const wf = sectorWorkflows[lang][sectorId];
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    setActiveIdx(0);
  }, [sectorId]);

  if (!wf) return null;
  const activeStep = wf.steps[activeIdx] ?? wf.steps[0];

  return (
    <div className="mb-14">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="mb-1 block font-mono text-xs font-medium text-accent">
            {isEN ? 'Automation Flow · Illustrated' : 'Alur Otomasi · Ilustrasi'}
          </span>
          <h2 className="text-xl font-semibold text-foreground sm:text-2xl">
            {isEN ? 'How it works in practice' : 'Cara kerja di lapangan'}
          </h2>
          <p className="mt-1 text-sm text-bodyText sm:text-base">{wf.subtitle}</p>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-muted">
          <img
            src="/workflow/check-sync-seal.svg"
            alt=""
            aria-hidden="true"
            className="workflow-svg-img h-6 w-6 shrink-0"
          />
          <span>{isEN ? 'Click each step for details' : 'Klik tiap tahap untuk lihat detail'}</span>
        </div>
      </div>

      <div className="surface-card outer-squircle p-6 shadow-elevated sm:p-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[180px_1fr]">
          {/* Open Peeps Bust Character Guide */}
          <div className="outer-squircle relative flex flex-col items-center justify-end bg-surfaceTint/70 p-4 pt-5">
            <div className="peep-bust-wrap flex h-44 w-36 items-end justify-center">
              <img
                src={`/workflow/peep-${sector.id}.svg`}
                alt=""
                aria-hidden="true"
                className="workflow-svg-img max-h-full w-auto"
              />
            </div>
            <span className="mt-2 rounded-full bg-surface px-2.5 py-1 text-center font-mono text-[11px] font-medium text-foreground shadow-ambient">
              {isEN ? `${sector.name} Team` : `Tim ${sector.name}`}
            </span>
          </div>

          {/* 3-Step SVG Storyboard Flow */}
          <div className="space-y-5">
            <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
              {wf.steps.map((st, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <Fragment key={st.badge}>
                    <button
                      type="button"
                      data-wf-step={idx}
                      aria-pressed={isActive}
                      onClick={() => setActiveIdx(idx)}
                      className={`sector-wf-btn workflow-step-card cursor-pointer rounded-2xl bg-surfaceTint/70 p-4 text-left transition-[transform,background-color,box-shadow] hover:bg-surfaceTint ${
                        isActive ? 'is-active' : ''
                      }`}
                    >
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-medium text-accent">{st.badge}</span>
                        <div className="flex items-center gap-1.5">
                          <img
                            src={`/workflow/${st.prop}.svg`}
                            alt=""
                            aria-hidden="true"
                            className="workflow-svg-img h-9 w-9 shrink-0"
                          />
                          {st.secondaryProp && (
                            <img
                              src={`/workflow/${st.secondaryProp}.svg`}
                              alt=""
                              aria-hidden="true"
                              className="workflow-svg-img h-6 w-6 shrink-0 opacity-90"
                            />
                          )}
                        </div>
                      </div>
                      <h3 className="mb-1 text-sm font-semibold text-foreground">{st.title}</h3>
                      <p className="text-xs leading-relaxed text-bodyText">{st.desc}</p>
                    </button>
                    {idx < wf.steps.length - 1 && (
                      <div className="hidden h-6 w-10 items-center justify-center opacity-80 md:flex" aria-hidden="true">
                        <img
                          src="/workflow/horizontal-flow-connector.svg"
                          alt=""
                          className="workflow-svg-img h-full w-full"
                        />
                      </div>
                    )}
                  </Fragment>
                );
              })}
            </div>

            {/* Interactive Step Readout */}
            <div id="sector-wf-readout" className="flex items-start gap-3 rounded-xl bg-surfaceTint/50 p-4">
              <img
                src="/workflow/check-sync-seal.svg"
                alt=""
                aria-hidden="true"
                className="workflow-svg-img mt-0.5 h-5 w-5 shrink-0"
              />
              <div className="text-sm leading-relaxed text-bodyText">
                <span className="mr-1.5 font-semibold text-foreground">{activeStep.title}:</span>
                <span>{activeStep.detail}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
