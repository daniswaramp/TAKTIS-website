import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Plan } from '../content';
import { CaretDownIcon, CheckIcon } from '../components/Icons';
import { RevealGroup } from '../components/RevealGroup';
import { SegmentedControl } from '../components/SegmentedControl';
import { useContent } from '../i18n';
import { track } from '../lib/analytics';
import { prefersReducedMotion } from '../lib/motion';

type Category = 'otomasi' | 'excel';

const pill = 'inline-flex items-center rounded-full border px-4 text-xs font-medium';
const pillOn = 'border-accent/60 bg-accent text-accentForeground shadow-ambient';
const pillOff = 'border-hairline bg-surfaceTint text-foreground';
const btnBase =
  'btn-tactile inline-flex min-h-[44px] items-center justify-center rounded-full px-6 py-3 text-sm font-medium';
const btnPrimary = `${btnBase} bg-accent text-accentForeground shadow-ambient hover-accent`;
const btnSecondary = `${btnBase} border border-hairline bg-surfaceTint text-foreground hover-surface`;

/** Collapsible panel using the site's accordion motion (same as the FAQ). */
function Disclosure({ summary, children, className = '' }: { summary: string; children: ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={`overflow-hidden rounded-xl border border-hairline bg-surfaceTint/60 ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="hover-surface flex min-h-[44px] w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm font-medium text-foreground"
      >
        <span>{summary}</span>
        <CaretDownIcon
          className={`h-4 w-4 shrink-0 text-muted transition-transform duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div id={id} data-open={open ? 'true' : 'false'} aria-hidden={!open} className="faq-accordion-grid">
        <div className="faq-accordion-inner">
          <div className="border-t border-hairline px-4 py-3.5">{children}</div>
        </div>
      </div>
    </div>
  );
}

function VpsOptions({ plan, heading }: { plan: Plan; heading: string }) {
  const [active, setActive] = useState(0);
  const current = plan.vps[active] ?? plan.vps[0];
  return (
    <div className="mt-3">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">{heading}</p>
      <div role="group" aria-label={`${heading} ${plan.name}`} className="mb-2 flex flex-wrap gap-2">
        {plan.vps.map((opt, i) => (
          <button
            key={opt.id}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`btn-tactile min-h-[40px] ${pill} ${i === active ? pillOn : `${pillOff} hover-surface`}`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="text-sm leading-relaxed text-bodyText">
        {current.note}
      </p>
    </div>
  );
}

function readCategory(): Category {
  if (typeof window === 'undefined') return 'otomasi';
  return new URLSearchParams(window.location.search).get('kategori') === 'excel' ? 'excel' : 'otomasi';
}

export function Plans({ asPage = false }: { asPage?: boolean }) {
  const c = useContent();
  const s = c.sections.plans;
  const [tab, setTab] = useState<Category>('otomasi');
  const tabsRef = useRef<HTMLDivElement>(null);

  // Open the tab named in ?kategori= after hydration, so pre-rendered HTML and the client agree.
  useEffect(() => {
    const initial = readCategory();
    if (initial !== 'otomasi') setTab(initial);
  }, []);

  const choose = (next: Category) => {
    setTab(next);
    if (!asPage || typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('kategori', next);
    window.history.replaceState(window.history.state, '', url);
  };

  const automation = c.plans.filter((p) => !p.oneOff && !p.contactOnly);
  const excel = c.plans.filter((p) => p.oneOff);
  const contact = c.plans.find((p) => p.contactOnly);
  const shown = tab === 'otomasi' ? automation : excel;
  const CardTitle = asPage ? 'h2' : 'h3';
  const StripTitle = asPage ? 'h3' : 'h4';

  const renderCard = (plan: Plan, idx: number) => (
    <article
      key={plan.id}
      data-featured={plan.featured ? 'true' : undefined}
      style={{ '--stagger': idx } as CSSProperties}
      className={`reveal-item outer-squircle glass-surface flex min-w-0 flex-col border p-6 sm:p-8 ${
        plan.featured ? 'border-accent/60 shadow-elevated' : 'border-hairline shadow-ambient'
      }`}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
        <CardTitle className="text-xl font-semibold tracking-[-0.01em] text-foreground">{plan.name}</CardTitle>
        {plan.featured ? (
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accentForeground">{s.popular}</span>
        ) : (
          plan.tag && (
            <span className="rounded-full border border-hairline bg-surfaceTint px-3 py-1 text-xs font-medium text-bodyText">
              {plan.tag}
            </span>
          )
        )}
      </div>
      <p className="mb-5 text-sm leading-relaxed text-bodyText sm:text-base">{plan.forWho}</p>

      <div className="mb-5 border-y border-hairline py-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{s.priceFromLabel}</p>
        <p className="mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 tabular-nums">
          <span className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">{plan.price}</span>
          <span className="text-sm font-medium text-bodyText">{plan.priceNote}</span>
        </p>
        <p className="mt-2 text-xs font-medium text-muted">
          {s.deliveryLabel} {plan.delivery}
        </p>
      </div>

      <div className="flex-grow">
        {plan.includesLead && <p className="mb-3 text-sm font-semibold text-accentHover">{plan.includesLead}</p>}
        <ul className="mb-5 space-y-3">
          {plan.includes.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed text-bodyText">
              <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-accentHover" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {plan.techSummary && plan.tech && (
          <Disclosure summary={plan.techSummary} className="mb-5">
            <ul className="space-y-2 text-sm leading-relaxed text-bodyText">
              {plan.tech.map((row) => (
                <li key={row.label}>
                  <strong className="font-semibold text-foreground">{row.label}:</strong> {row.text}
                </li>
              ))}
            </ul>
            {plan.vps.length > 1 && <VpsOptions plan={plan} heading={s.backendHeading} />}
          </Disclosure>
        )}
      </div>

      <Link
        to="/kontak"
        viewTransition
        onClick={() => track('plan_viewed', { plan: plan.id })}
        className={`w-full ${plan.featured ? btnPrimary : btnSecondary}`}
      >
        {plan.cta}
      </Link>
    </article>
  );

  return (
    <section id="paket" className={asPage ? 'panel-enter py-16 md:py-24' : 'py-20 md:py-28'}>
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto mb-8 max-w-2xl space-y-4 text-center">
          {asPage ? (
            <h1 className="text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-5xl">
              {s.title}
            </h1>
          ) : (
            <h2 className="text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-foreground sm:text-3xl">
              {s.title}
            </h2>
          )}
          <p className="text-base leading-relaxed text-bodyText sm:text-lg">{s.subtitle}</p>
        </div>

        <div ref={tabsRef} className="mb-8 flex scroll-mt-28 justify-center">
          <SegmentedControl<Category>
            ariaLabel={s.categoryLabel}
            value={tab}
            onChange={choose}
            phoneColumns={2}
            className="w-full max-w-[540px] sm:grid sm:grid-cols-2"
            buttonClassName="min-h-[56px] rounded-lg px-4 py-2 text-sm"
            options={[
              { id: 'otomasi', label: s.tabs.otomasi.label, hint: s.tabs.otomasi.hint },
              { id: 'excel', label: s.tabs.excel.label, hint: s.tabs.excel.hint },
            ]}
          />
        </div>

        <div key={tab} className="panel-enter">
          <RevealGroup className="grid gap-6 md:grid-cols-2 md:gap-8">
            {shown.map((plan, idx) => renderCard(plan, idx))}
          </RevealGroup>

          {tab === 'otomasi' && contact && (
            <aside
              aria-label={contact.name}
              className="on-accent outer-squircle mt-6 flex flex-col gap-5 bg-accent p-6 text-accentForeground shadow-ambient sm:p-7 md:mt-8 md:flex-row md:items-center md:justify-between"
            >
              <div className="min-w-0 space-y-2">
                <StripTitle className="text-base font-semibold text-accentForeground sm:text-lg">{contact.name}</StripTitle>
                <p className="text-sm leading-relaxed text-accentForeground/90">{contact.hook}</p>
                <ul className="flex flex-wrap gap-x-5 gap-y-1 text-xs font-medium text-accentForeground/85">
                  {contact.includes.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
              <Link
                to="/kontak"
                viewTransition
                onClick={() => track('plan_viewed', { plan: contact.id })}
                className={`${btnBase} w-full shrink-0 bg-accentForeground text-accent shadow-ambient transition-opacity hover:opacity-90 focus-visible:outline-accentForeground md:w-auto`}
              >
                {contact.cta}
              </Link>
            </aside>
          )}

          {tab === 'excel' && (
            <aside
              aria-label={s.jump.cta}
              className="outer-squircle glass-surface mt-6 flex flex-col gap-5 border border-hairline p-6 shadow-ambient sm:p-7 md:mt-8 md:flex-row md:items-center md:justify-between"
            >
              <div className="min-w-0 space-y-2">
                <StripTitle className="text-base font-semibold text-foreground sm:text-lg">{s.jump.title}</StripTitle>
                <p className="text-sm leading-relaxed text-bodyText">{s.jump.text}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  choose('otomasi');
                  tabsRef.current?.scrollIntoView?.({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
                }}
                className={`${btnPrimary} w-full shrink-0 md:w-auto`}
              >
                {s.jump.cta}
              </button>
            </aside>
          )}
        </div>

        <Disclosure summary={s.compare.summary} className="mt-10">
          <div className="-mx-1 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline">
                  <th scope="col" className="px-3 py-2.5 font-semibold text-muted">
                    {s.compare.aspect}
                  </th>
                  {[...excel, ...automation].map((p) => (
                    <th
                      key={p.id}
                      scope="col"
                      className={`px-3 py-2.5 font-semibold text-foreground ${p.featured ? 'bg-accent/10' : ''}`}
                    >
                      {p.name}
                      {p.featured ? ` ${s.compare.popularSuffix}` : ''}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.compare.rows.map((row) => (
                  <tr key={row.label} className="border-b border-hairline last:border-b-0">
                    <th scope="row" className="px-3 py-2.5 font-medium text-foreground">
                      {row.label}
                    </th>
                    {row.values.map((v, i) => (
                      <td key={i} className={`px-3 py-2.5 tabular-nums text-bodyText ${i === 3 ? 'bg-accent/10' : ''}`}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Disclosure>

        <p className="mt-6 text-sm leading-relaxed text-bodyText">{s.monthlyIncludes}</p>
        <p className="mt-2 text-sm leading-relaxed text-bodyText">{s.exclusions}</p>
      </div>
    </section>
  );
}
