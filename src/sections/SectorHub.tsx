import { Link } from 'react-router-dom';
import { useContent } from '../i18n';

const groupOrder = ['usaha', 'pendidikan', 'riset'] as const;

// The /solusi page: every sector, grouped by who it is for.
export function SectorHub() {
  const c = useContent();
  const t = c.sectorsSection;
  return (
    <section id="solusi" className="mx-auto max-w-6xl px-4 py-16">
      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-logo-teal">{t.eyebrow}</p>
      <h1 className="mt-2 text-3xl">{t.title}</h1>
      <p className="mt-3 max-w-2xl font-sans text-lg text-body">{t.lede}</p>
      {groupOrder.map((g) => (
        <div key={g} className="mt-10">
          <h2 className="text-xl">{t.groups[g]}</h2>
          <div className="stagger mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.sectors
              .filter((s) => s.group === g)
              .map((s) => (
                <Link
                  key={s.id}
                  to={`/solusi/${s.id}`}
                  viewTransition
                  className="spot btn-micro flex flex-col rounded-g2-md border border-border bg-white p-5"
                >
                  <h3 className="text-lg">{s.name}</h3>
                  <p className="mt-2 flex-1 font-sans text-sm text-body">{s.short}</p>
                  <span className="mt-4 font-sans text-sm font-semibold text-logo-teal">{t.open} →</span>
                </Link>
              ))}
          </div>
        </div>
      ))}
      <p className="mt-10 font-sans text-sm text-body">{t.notListed}</p>
    </section>
  );
}
