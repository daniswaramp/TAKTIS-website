import { useState, type CSSProperties } from 'react';
import { CheckIcon } from '../components/Icons';
import { SegmentedControl } from '../components/SegmentedControl';
import { useContent } from '../i18n';
import type { SectorId } from '../lib/pages';

export function SectorPreview() {
  const c = useContent();
  const homeSectors = c.sectors.slice(0, 3);
  const [selection, setSelection] = useState<{ id: SectorId; dir: 1 | -1 }>({
    id: homeSectors[0].id,
    dir: 1,
  });
  const selectedId = selection.id;
  const activeSector = homeSectors.find((s) => s.id === selectedId) ?? homeSectors[0];
  const copy = c.sections.sectors;

  const handleSelect = (nextId: SectorId) => {
    const currIdx = homeSectors.findIndex((s) => s.id === selectedId);
    const nextIdx = homeSectors.findIndex((s) => s.id === nextId);
    setSelection({ id: nextId, dir: nextIdx >= currIdx ? 1 : -1 });
  };

  return (
    <section className="bg-surfaceTint/70 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 max-w-2xl">
          <h2 className="mb-3 text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-foreground sm:text-3xl">
            {copy.homeTitle}
          </h2>
          <p className="text-base text-bodyText">{copy.homeSubtitle}</p>
        </div>

        <div className="mb-10">
          <SegmentedControl
            value={selectedId}
            onChange={handleSelect}
            ariaLabel={copy.homeTitle}
            phoneColumns={1}
            options={homeSectors.map((sec) => ({ id: sec.id, label: sec.name }))}
          />
        </div>

        <div
          key={activeSector.id}
          className="swap-enter-x grid gap-10 md:grid-cols-2 md:gap-16"
          style={{ '--swap-x': `${selection.dir * 10}px` } as CSSProperties}
        >
          <div>
            <h3 className="mb-5 text-sm font-semibold text-muted">{c.caseStudy.beforeLabel}</h3>
            <ul className="space-y-4">
              {activeSector.pain.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-bodyText">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-subtleText" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold" style={{ color: 'var(--check-fg)' }}>
              {c.caseStudy.afterLabel}
            </h3>
            <ul className="space-y-4">
              {activeSector.scenario.after.map((item) => (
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
