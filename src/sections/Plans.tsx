import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { CheckIcon } from '../components/Icons';
import { RevealGroup } from '../components/RevealGroup';
import { useContent } from '../i18n';
import { track } from '../lib/analytics';

export function Plans({ asPage = false }: { asPage?: boolean }) {
  const c = useContent();
  const s = c.sections.plans;

  return (
    <section id="paket" className={asPage ? 'panel-enter py-16 md:py-24' : 'py-20 md:py-28'}>
      <div className="mx-auto max-w-6xl px-6">
        {asPage ? (
          <div className="mb-14 max-w-3xl space-y-4">
            <h1 className="text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-5xl">
              {s.title}
            </h1>
            <p className="text-base leading-relaxed text-bodyText sm:text-lg">{s.subtitle}</p>
          </div>
        ) : (
          <h2 className="mb-12 text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-foreground sm:text-3xl">
            {s.title}
          </h2>
        )}

        <RevealGroup className="grid gap-6 md:grid-cols-3 md:gap-8">
          {c.plans.map((plan, idx) => (
            <article
              key={plan.id}
              data-featured={plan.featured ? 'true' : undefined}
              style={{ '--stagger': idx } as CSSProperties}
              className={`reveal-item outer-squircle glass-surface flex flex-col border p-8 ${
                plan.featured ? 'border-accent/60 shadow-elevated' : 'border-hairline shadow-ambient'
              }`}
            >
              <div className="mb-6">
                {asPage ? (
                  <h2 className="mb-2 text-lg font-semibold text-foreground">{plan.name}</h2>
                ) : (
                  <h3 className="mb-2 text-lg font-semibold text-foreground">{plan.name}</h3>
                )}
                <p className="mb-2 text-2xl font-semibold tabular-nums text-foreground">{plan.priceFrom}</p>
                <p className="text-sm leading-relaxed text-bodyText">{plan.forWho}</p>
              </div>

              <ul className="mb-8 flex-grow space-y-3">
                {plan.includes.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-bodyText">
                    <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-accentHover" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/kontak"
                viewTransition
                onClick={() => track('plan_viewed', { plan: plan.id })}
                className={`btn-tactile inline-flex min-h-[44px] w-full items-center justify-center rounded-full px-6 py-3 text-sm font-medium ${
                  plan.featured
                    ? 'bg-accent text-accentForeground shadow-ambient hover-accent'
                    : 'border border-hairline bg-surfaceTint text-foreground hover-surface'
                }`}
              >
                {s.askPlan}
              </Link>
            </article>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
