import { Link } from 'react-router-dom';
import { useContent } from '../i18n';
import { track } from '../lib/analytics';

// Homepage strip under the hero: one tap to the sector page closest to the visitor.
export function SectorPicker() {
  const c = useContent();
  const t = c.sectorsSection;
  return (
    <section id="pilih-bidang" aria-labelledby="pilih-bidang-title" className="mx-auto max-w-6xl px-4 py-12">
      <h2 id="pilih-bidang-title" className="text-2xl">{t.pickerTitle}</h2>
      <p className="mt-2 max-w-2xl font-sans text-body">{t.pickerLede}</p>
      <ul className="stagger mt-6 flex flex-wrap gap-3">
        {c.sectors.map((s) => (
          <li key={s.id}>
            <Link
              to={`/solusi/${s.id}`}
              viewTransition
              onClick={() => track('sector_picked', { sector: s.id })}
              className="btn-micro inline-flex rounded-g2-sm border border-border bg-white px-4 py-2 font-sans text-sm font-semibold text-deep-navy"
            >
              {s.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
