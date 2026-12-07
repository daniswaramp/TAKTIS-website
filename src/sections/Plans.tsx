import { Link } from 'react-router-dom';
import { useContent } from '../i18n';
import { track } from '../lib/analytics';

// The Paket page has the page's h1; on a sector page the heading is a level lower.
export function Plans({ heading = 'h1' }: { heading?: 'h1' | 'h2' }) {
  const Heading = heading;
  const c = useContent();
  const { plans } = c;
  return (
    <section id="paket" className="py-16">
      <div className="mx-auto max-w-6xl px-4">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-logo-teal">{c.sections.plans.eyebrow}</p>
        <Heading className="mt-2 text-3xl">{c.sections.plans.title}</Heading>
        <div className="stagger mt-8 grid gap-5 md:grid-cols-3">
          {plans.map((p) => {
            const featured = p.id === 'bertumbuh';
            return (
            <article
              key={p.id}
              data-featured={featured ? 'true' : undefined}
              className={`spot flex flex-col rounded-g2-md bg-white p-6 ${featured ? 'border-2 border-logo-teal shadow-lg' : 'border border-border'}`}
            >
              <h3 className="text-xl">{p.name}</h3>
              <p className="mt-2 font-display text-2xl font-extrabold text-logo-teal">{p.priceFrom}</p>
              <p className="mt-2 font-sans text-sm text-body">{p.forWho}</p>
              <ul className="mt-4 flex-1 list-disc space-y-1 pl-5 font-sans text-sm text-body">
                {p.includes.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <Link
                to="/kontak"
                viewTransition
                onClick={() => track('plan_viewed', { plan: p.id })}
                className={`btn-micro mt-6 rounded-g2-sm px-4 py-2 text-center font-sans text-sm font-semibold ${featured ? 'btn-shine bg-logo-teal text-white' : 'border border-border text-deep-navy'}`}
              >
                {c.ui.askPlan} {p.name}
              </Link>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
