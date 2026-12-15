import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import type { Plan } from '../content';
import { CheckIcon } from '../components/Icons';
import { PlanModal } from '../components/PlanModal';
import { RevealGroup } from '../components/RevealGroup';
import { useContent } from '../i18n';
import { track } from '../lib/analytics';

const pill = 'inline-flex items-center rounded-full border px-4 text-xs font-medium';
const pillOn = 'border-accent/60 bg-accent text-accentForeground shadow-ambient';
const pillOff = 'border-hairline bg-surfaceTint text-foreground';

function VpsOptions({
  plan,
  heading,
  active,
  onSelect,
}: {
  plan: Plan;
  heading: string;
  active: number;
  onSelect: (i: number) => void;
}) {
  const current = plan.vps[active] ?? plan.vps[0];
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-foreground">{heading}</p>
      <div className="mb-2 flex flex-wrap gap-2">
        {plan.vps.length > 1 ? (
          plan.vps.map((opt, i) => (
            <button
              key={opt.id}
              type="button"
              aria-pressed={i === active}
              onClick={() => onSelect(i)}
              className={`btn-tactile min-h-[44px] ${pill} ${i === active ? pillOn : `${pillOff} hover-surface`}`}
            >
              {opt.label}
            </button>
          ))
        ) : (
          <span className={`min-h-[32px] ${pill} ${pillOff}`}>{current.label}</span>
        )}
      </div>
      <p aria-live="polite" className="text-sm leading-relaxed text-bodyText">
        {current.note}
      </p>
    </div>
  );
}

/** Starter, Growth and Enterprise: the full card. The price follows the selected backend. */
function MainCard({ plan, idx, asPage }: { plan: Plan; idx: number; asPage: boolean }) {
  const s = useContent().sections.plans;
  const start = Math.max(0, plan.vps.findIndex((v) => v.recommended));
  const [vpsIdx, setVpsIdx] = useState(start);
  const sel = plan.vps[vpsIdx];
  const price = { priceFrom: sel?.priceFrom ?? plan.priceFrom, priceNote: sel?.priceNote ?? plan.priceNote };

  return (
    <article
      data-featured={plan.featured ? 'true' : undefined}
      style={{ '--stagger': idx } as CSSProperties}
      className={`reveal-item outer-squircle glass-surface flex flex-col border p-8 ${
        plan.featured ? 'border-accent/60 shadow-elevated' : 'border-hairline shadow-ambient'
      }`}
    >
      <div className="mb-6">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          {asPage ? (
            <h2 className="text-lg font-semibold text-foreground">{plan.name}</h2>
          ) : (
            <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
          )}
          {plan.featured && (
            <span className="rounded-full border border-accent/60 px-3 py-0.5 text-xs font-medium text-accentHover">
              {s.popular}
            </span>
          )}
        </div>
        <div aria-live="polite">
          <p className="mb-1 text-2xl font-semibold tabular-nums text-foreground">{price.priceFrom}</p>
          <p className="mb-2 text-sm font-medium tabular-nums text-foreground">{price.priceNote}</p>
        </div>
        <p className="text-sm leading-relaxed text-bodyText">{plan.forWho}</p>
      </div>

      <div className="flex-grow">
        <ul className="mb-6 space-y-3">
          {plan.includes.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed text-bodyText">
              <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-accentHover" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {plan.vps.length > 0 && (
          <VpsOptions plan={plan} heading={s.backendHeading} active={vpsIdx} onSelect={setVpsIdx} />
        )}
        <PlanModal plan={plan} price={price} />
      </div>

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
  );
}

/** Spark and Lite: a quiet, flat card so the spotlight stays on the main plans. */
function CompactCard({ plan, idx, asPage }: { plan: Plan; idx: number; asPage: boolean }) {
  const s = useContent().sections.plans;
  const price = { priceFrom: plan.priceFrom, priceNote: plan.priceNote };
  return (
    <article
      style={{ '--stagger': idx } as CSSProperties}
      className="reveal-item outer-squircle flex flex-col gap-3 border border-hairline p-5"
    >
      <div>
        {asPage ? (
          <h2 className="text-base font-semibold text-foreground">{plan.name}</h2>
        ) : (
          <h3 className="text-base font-semibold text-foreground">{plan.name}</h3>
        )}
        <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
          <span className="text-lg font-semibold tabular-nums text-foreground">{plan.priceFrom}</span>
          <span className="text-sm tabular-nums text-bodyText">{plan.priceNote}</span>
        </p>
        <p className="mt-1 text-sm leading-relaxed text-bodyText">{plan.forWho}</p>
      </div>
      <div className="flex flex-wrap items-center gap-x-6">
        <PlanModal plan={plan} price={price} compact />
        <Link
          to="/kontak"
          viewTransition
          onClick={() => track('plan_viewed', { plan: plan.id })}
          className="flex min-h-[44px] items-center text-sm font-medium text-foreground underline-offset-4 hover:underline"
        >
          {s.askPlan}
        </Link>
      </div>
    </article>
  );
}

export function Plans({ asPage = false }: { asPage?: boolean }) {
  const c = useContent();
  const s = c.sections.plans;
  const main = c.plans.filter((p) => !p.oneOff);
  const oneOff = c.plans.filter((p) => p.oneOff);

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
          {main.map((plan, idx) => (
            <MainCard key={plan.id} plan={plan} idx={idx} asPage={asPage} />
          ))}
        </RevealGroup>

        {oneOff.length > 0 && (
          <div className="mt-12">
            <p className="mb-4 text-sm font-medium text-muted">{s.oneOffHeading}</p>
            <RevealGroup className="grid gap-4 md:grid-cols-2 md:gap-6">
              {oneOff.map((plan, idx) => (
                <CompactCard key={plan.id} plan={plan} idx={idx} asPage={asPage} />
              ))}
            </RevealGroup>
          </div>
        )}

        <p className="mt-8 text-sm leading-relaxed text-bodyText">{s.exclusions}</p>
      </div>
    </section>
  );
}
