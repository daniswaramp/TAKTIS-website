import { useState, type CSSProperties } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CtaBar } from '../components/CtaBar';
import { ArrowUpRightIcon } from '../components/Icons';
import { SegmentedControl } from '../components/SegmentedControl';
import type { SectorGroup } from '../content';
import { useContent, useLang } from '../i18n';
import { triggerRouteMorph } from '../lib/morph';
import { Head } from '../seo/Head';

type FilterGroup = 'semua' | SectorGroup;

const GROUPS: readonly FilterGroup[] = ['semua', 'usaha', 'pendidikan', 'riset'];

export function SolusiPage() {
  const c = useContent();
  const { lang } = useLang();
  const navigate = useNavigate();
  const [selection, setSelection] = useState<{ group: FilterGroup; dir: 1 | -1 }>({
    group: 'semua',
    dir: 1,
  });
  const group = selection.group;
  const s = c.sections.sectors;
  const filtered = group === 'semua' ? c.sectors : c.sectors.filter((sec) => sec.group === group);

  const handleGroupChange = (next: FilterGroup) => {
    const currIdx = GROUPS.indexOf(group);
    const nextIdx = GROUPS.indexOf(next);
    setSelection({ group: next, dir: nextIdx >= currIdx ? 1 : -1 });
  };

  return (
    <>
      <Head page="solusi" />
      <section className="panel-enter py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 max-w-3xl space-y-4">
            <h1 className="text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-5xl">
              {s.solusiTitle}
            </h1>
            <p className="text-base leading-relaxed text-bodyText sm:text-lg">{s.solusiSubtitle}</p>
          </div>

          <div className="mb-12">
            <SegmentedControl
              value={group}
              onChange={handleGroupChange}
              ariaLabel={s.solusiTitle}
              phoneColumns={2}
              options={GROUPS.map((g) => ({
                id: g,
                label: g === 'semua' ? (lang === 'en' ? 'All' : 'Semua') : s.groups[g],
              }))}
            />
          </div>

          <div
            key={group}
            className="swap-enter-x grid gap-6 md:grid-cols-2"
            style={{ '--swap-x': `${selection.dir * 10}px` } as CSSProperties}
          >
            {filtered.map((sector) => (
              <Link
                key={sector.id}
                to={`/solusi/${sector.id}`}
                data-morph-target={`sector-${sector.id}`}
                data-morph-sector={sector.id}
                onClick={(e) => {
                  e.preventDefault();
                  void triggerRouteMorph({
                    sourceEl: e.currentTarget,
                    targetKey: `sector-${sector.id}`,
                    sectorId: sector.id,
                    to: `/solusi/${sector.id}`,
                    navigate,
                  });
                }}
                className="btn-tactile surface-card outer-squircle hover-surface flex h-full w-full flex-col justify-between p-7 text-left shadow-ambient transition-colors"
              >
                <div>
                  <div className="mb-2.5 flex items-start justify-between gap-4">
                    <h2 data-morph-title className="text-lg font-semibold text-foreground">{sector.name}</h2>
                    <span
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                      style={{ backgroundColor: 'var(--status-sync-bg)', color: 'var(--accent)' }}
                    >
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="text-base leading-relaxed text-bodyText">{sector.short}</p>
                </div>
                <span className="mt-auto inline-block pt-4 font-mono text-xs font-medium text-accent">
                  {lang === 'en' ? 'View solution flow' : 'Lihat alur solusi'}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBar />
    </>
  );
}
