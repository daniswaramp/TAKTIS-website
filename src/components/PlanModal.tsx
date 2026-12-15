import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import type { Plan } from '../content';
import { useContent } from '../i18n';
import { track } from '../lib/analytics';
import { prefersReducedMotion } from '../lib/motion';
import { CheckIcon, CloseIcon, MinusIcon } from './Icons';

const EXIT_MS = 200;
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** "Lihat rincian" button plus the pop-up it opens (portal, animated in and out, focus kept inside). */
export function PlanModal({
  plan,
  price,
  compact = false,
}: {
  plan: Plan;
  /** Price for the backend currently selected on the card. */
  price: { priceFrom: string; priceNote: string };
  compact?: boolean;
}) {
  const s = useContent().sections.plans;
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const titleId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const finishClose = useCallback(() => {
    timerRef.current = null;
    setClosing(false);
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  const close = useCallback(() => {
    if (timerRef.current !== null) return;
    if (prefersReducedMotion()) {
      finishClose();
      return;
    }
    setClosing(true);
    timerRef.current = setTimeout(finishClose, EXIT_MS);
  }, [finishClose]);

  // While open: lock page scroll, close on Escape, keep Tab inside the pop-up.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = { html: html.style.overflow, body: document.body.style.overflow, pad: document.body.style.paddingRight };
    const gap = window.innerWidth - html.clientWidth;
    html.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !dialogRef.current.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !dialogRef.current.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      html.style.overflow = prev.html;
      document.body.style.overflow = prev.body;
      document.body.style.paddingRight = prev.pad;
    };
  }, [open, close]);

  useEffect(
    () => () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    },
    [],
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className={`flex min-h-[44px] cursor-pointer items-center text-sm font-medium text-accentHover ${compact ? '' : 'mb-6'}`}
      >
        {s.detailsOpen}
      </button>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-[60] flex items-end justify-center p-4 sm:items-center sm:p-6">
            <div
              aria-hidden="true"
              className={`fixed inset-0 bg-background/85 backdrop-blur-md ${closing ? 'menu-backdrop-exit' : 'menu-backdrop-enter'}`}
              onClick={close}
            />
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              className={`${closing ? 'modal-exit' : 'modal-enter'} outer-squircle relative flex max-h-[85vh] w-full max-w-2xl flex-col border border-hairline bg-surface shadow-elevated`}
            >
              <div className="flex items-start justify-between gap-4 border-b border-hairline p-6 pb-5">
                <div>
                  <h2 id={titleId} className="mb-1 text-lg font-semibold text-foreground">
                    {plan.name}
                  </h2>
                  <p className="text-xl font-semibold tabular-nums text-foreground">
                    {price.priceFrom} <span className="text-sm font-medium">{price.priceNote}</span>
                  </p>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  aria-label={s.detailsClose}
                  onClick={close}
                  className="btn-tactile -mr-2 -mt-2 flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full text-muted hover-text"
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-6 overflow-y-auto overscroll-contain p-6">
                {compact && (
                  <div>
                    <p className="mb-1 text-sm leading-relaxed text-bodyText">{plan.forWho}</p>
                    <p className="mb-3 mt-4 text-xs font-semibold uppercase tracking-wide text-foreground">{s.servicesHeading}</p>
                    <ul className="space-y-2">
                      {plan.includes.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-relaxed text-bodyText">
                          <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-accentHover" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    {plan.vps.length > 0 && (
                      <p className="mt-3 text-sm leading-relaxed text-bodyText">
                        <span className="font-medium text-foreground">{plan.vps[0].label}:</span> {plan.vps[0].note}
                      </p>
                    )}
                  </div>
                )}
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-foreground">{s.examplesHeading}</p>
                  <p className="mb-3 text-xs leading-relaxed text-bodyText">{s.examplesNote}</p>
                  <ul className="list-disc space-y-2 pl-5">
                    {plan.examples.map((item) => (
                      <li key={item} className="text-sm leading-relaxed text-bodyText">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-foreground">{s.prosHeading}</p>
                    <ul className="space-y-2">
                      {plan.pros.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-relaxed text-bodyText">
                          <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-accentHover" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-foreground">{s.consHeading}</p>
                    <ul className="space-y-2">
                      {plan.cons.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-relaxed text-bodyText">
                          <MinusIcon className="mt-1 h-4 w-4 shrink-0 text-bodyText" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="border-t border-hairline p-6 pt-5">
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
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
