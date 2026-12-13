import { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrandIcon } from '../components/BrandIcon';
import { CtaBar } from '../components/CtaBar';
import { ArrowLeftIcon, CheckIcon } from '../components/Icons';
import { SectorWorkflow } from '../components/SectorWorkflow';
import { useContent } from '../i18n';
import { track } from '../lib/analytics';
import { triggerRouteMorph } from '../lib/morph';
import type { SectorId } from '../lib/pages';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { Head } from '../seo/Head';
import { site } from '../site.config';

export function SectorDetailPage({ sectorId }: { sectorId: SectorId }) {
  const c = useContent();
  const navigate = useNavigate();
  const detailCardRef = useRef<HTMLDivElement>(null);
  const sector = c.sectors.find((s) => s.id === sectorId) ?? c.sectors[0];
  const copy = c.sections.sectors;
  const allMods = [...c.modules, ...c.extensionModules];
  const usedMods = allMods.filter((m) => sector.modules.includes(m.code));

  return (
    <>
      <Head page={sector.id} />
      <section className="panel-enter py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Link
            to="/solusi"
            onClick={(e) => {
              e.preventDefault();
              void triggerRouteMorph({
                sourceEl: detailCardRef.current,
                targetKey: `sector-${sector.id}`,
                sectorId: sector.id,
                to: '/solusi',
                navigate,
              });
            }}
            className="mb-6 inline-flex min-h-[44px] items-center gap-2 text-sm text-muted hover-text"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            {copy.backToSolusi}
          </Link>

          <div
            ref={detailCardRef}
            data-morph-target={`sector-${sector.id}`}
            data-morph-sector={sector.id}
            className="surface-card outer-squircle mb-14 max-w-4xl space-y-3 p-7 shadow-elevated sm:p-9"
          >
            <h1
              data-morph-title
              className="text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-5xl"
            >
              {sector.title}
            </h1>
            <p className="text-base text-bodyText sm:text-lg">{sector.short}</p>
          </div>

          <SectorWorkflow sectorId={sector.id} />

          <div className="mb-16 grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="mb-5 text-sm font-semibold text-muted">{copy.painHeading}</h2>
              <ul className="space-y-4">
                {sector.pain.map((p) => (
                  <li key={p} className="flex gap-3 text-base leading-relaxed text-bodyText">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-subtleText" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-card outer-squircle p-7 shadow-elevated sm:p-8">
              <h2 className="mb-5 text-sm font-semibold text-accent">{sector.scenario.title}</h2>
              <div className="space-y-6">
                <div>
                  <p className="mb-2.5 text-xs font-medium text-muted">{c.caseStudy.beforeLabel}</p>
                  <ul className="space-y-2">
                    {sector.scenario.before.map((b) => (
                      <li key={b} className="text-sm leading-relaxed text-bodyText">
                        • {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4">
                  <p className="mb-2.5 text-xs font-medium" style={{ color: 'var(--check-fg)' }}>
                    {c.caseStudy.afterLabel}
                  </p>
                  <ul className="space-y-2.5">
                    {sector.scenario.after.map((a) => (
                      <li key={a} className="flex gap-2.5 text-sm leading-relaxed text-foreground">
                        <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-accentHover" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="mb-6 text-xl font-semibold text-foreground">{copy.modulesHeading}</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {usedMods.map((mod) => (
                <div key={mod.code}>
                  <span
                    className="mb-2 inline-block rounded border border-hairline bg-surface px-2 py-0.5 font-mono text-xs font-medium tabular-nums"
                    style={{ color: mod.color }}
                  >
                    {mod.code}
                  </span>
                  <h3 className="mb-1 text-base font-semibold text-foreground">{mod.title}</h3>
                  <p className="text-sm leading-relaxed text-bodyText">{mod.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <a
            href={buildWhatsAppUrl(site.whatsapp, sector.waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('whatsapp_clicked', { where: 'sector', sector: sector.id })}
            className="btn-tactile hover-accent inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-accent px-8 py-3.5 text-base font-medium text-accentForeground shadow-ambient"
          >
            <BrandIcon id="whatsapp" className="h-[18px] w-[18px]" />
            {copy.askSector}
          </a>
        </div>
      </section>
      <CtaBar />
    </>
  );
}
