import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CtaBar } from '../components/CtaBar';
import { ArrowRightIcon } from '../components/Icons';
import { SegmentedControl } from '../components/SegmentedControl';
import type { SectorGroup } from '../content';
import { useContent } from '../i18n';
import { Head } from '../seo/Head';

const GROUPS: readonly SectorGroup[] = ['usaha', 'pendidikan', 'riset'];

export function SolusiPage() {
  const c = useContent();
  const [group, setGroup] = useState<SectorGroup>('usaha');
  const s = c.sections.sectors;
  const filtered = c.sectors.filter((sec) => sec.group === group);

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
              onChange={setGroup}
              ariaLabel={s.solusiTitle}
              options={GROUPS.map((g) => ({ id: g, label: s.groups[g] }))}
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((sector) => (
              <Link
                key={sector.id}
                to={`/solusi/${sector.id}`}
                viewTransition
                className="btn-tactile surface-card outer-squircle hover-surface block w-full p-7 text-left shadow-ambient transition-colors"
              >
                <div className="mb-2 flex items-start justify-between gap-4">
                  <h2 className="text-lg font-semibold text-foreground">{sector.name}</h2>
                  <ArrowRightIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-muted" />
                </div>
                <p className="text-base leading-relaxed text-bodyText">{sector.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBar />
    </>
  );
}
