import { content } from '../content';
import { track } from '../lib/analytics';

export function Plans() {
  const { plans, retainer } = content;
  return (
    <section id="paket" className="bg-slate-tint py-16">
      <div className="mx-auto max-w-6xl px-4">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-teal">Paket</p>
        <h2 className="mt-2 text-3xl">Pilih yang sesuai tahap usaha Anda</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {plans.map((p) => (
            <article key={p.id} className="flex flex-col rounded-g2-md border border-border bg-white p-6">
              <h3 className="text-xl">{p.name}</h3>
              <p className="mt-2 font-display text-2xl font-extrabold text-accent-teal">{p.priceRange}</p>
              <p className="mt-2 font-sans text-sm text-body">{p.forWho}</p>
              <ul className="mt-4 flex-1 list-disc space-y-1 pl-5 font-sans text-sm text-body">
                {p.includes.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <a
                href="#kontak"
                onClick={() => track('plan_viewed', { plan: p.id })}
                aria-label={`Tanya paket ${p.name}`}
                className="mt-6 rounded-g2-sm border border-border px-4 py-2 text-center font-sans text-sm font-semibold text-deep-navy"
              >
                Tanya paket ini
              </a>
            </article>
          ))}
        </div>
        <p className="mt-6 font-sans text-sm text-body">
          <strong className="text-deep-navy">{retainer.name}</strong>: <span className="font-mono font-semibold">{retainer.price}</span>. {retainer.note}
        </p>
      </div>
    </section>
  );
}
