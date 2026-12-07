import { useEffect } from 'react';
import { useContent } from '../i18n';
import { track } from '../lib/analytics';
import { assets } from '../lib/assets';
import type { SectorId } from '../lib/sectorIds';

const List = ({ title, items, className }: { title: string; items: string[]; className: string }) => (
  <div className={`h-full rounded-g2-md border p-6 ${className}`}>
    <h3 className="font-mono text-sm font-semibold uppercase tracking-wider text-logo-teal">{title}</h3>
    <ul className="mt-3 list-disc space-y-2 pl-5 font-sans text-body">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  </div>
);

// One page for one sector, driven entirely by content.sectors. Sections are direct children of <main>.
export function SectorDetail({ id }: { id: SectorId }) {
  const c = useContent();
  const s = c.sectors.find((x) => x.id === id)!;
  const t = c.sectorsSection;
  const all = [...c.modules, ...c.extensionModules];
  const modules = s.modules.map((code) => all.find((m) => m.code === code)!);

  useEffect(() => {
    track('sector_viewed', { sector: id });
  }, [id]);

  return (
    <>
      <section id={`solusi-${id}`} className="mx-auto max-w-6xl px-4 py-16">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-logo-teal">{t.groups[s.group]}</p>
        <h1 className="mt-2 text-3xl md:text-4xl">{s.title}</h1>
        <p className="mt-3 max-w-2xl font-sans text-lg text-body">{s.short}</p>
        <h2 className="mt-10 text-xl">{t.painTitle}</h2>
        <ul className="stagger mt-4 grid gap-4 md:grid-cols-3">
          {s.pain.map((p) => (
            <li key={p} className="rounded-g2-md border border-border bg-white p-5 font-sans text-body">
              {p}
            </li>
          ))}
        </ul>
      </section>

      <section id={`solusi-${id}-modul`} className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl">{t.modulesTitle}</h2>
        <div className="stagger mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((m) => (
            <article key={m.code} className="spot rounded-g2-md border border-border bg-white p-5">
              <img src={assets.modules[m.code]} alt={`${c.ui.moduleAlt} ${m.title}`} className="h-28 w-full object-contain" />
              <p className="mt-3 font-mono text-sm font-bold" style={{ color: m.stroke }}>{m.code}</p>
              <h3 className="mt-1 text-lg">{m.title}</h3>
              <p className="mt-2 font-sans text-sm text-body">{m.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section id={`solusi-${id}-skenario`} className="mx-auto max-w-6xl px-4 py-16">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-logo-teal">{t.scenarioLabel}</p>
        <h2 className="mt-2 text-2xl">{s.scenario.title}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <List title={t.beforeLabel} items={s.scenario.before} className="border-border bg-white" />
          <List title={t.afterLabel} items={s.scenario.after} className="border-logo-teal bg-teal-50" />
        </div>
        <p className="mt-4 font-sans text-sm text-body">{t.scenarioNote}</p>
        <p className="mt-2 font-sans text-sm text-body">{t.priceNote}</p>
      </section>
    </>
  );
}
