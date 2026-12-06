import { useState } from 'react';
import { useContent } from '../i18n';
import { track } from '../lib/analytics';

export function Faq() {
  const c = useContent();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-16">
      <h2 className="text-3xl">{c.sections.faq.title}</h2>
      <div className="stagger mt-8 space-y-3">
        {c.faq.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="rounded-g2-sm border border-border bg-white">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => {
                    setOpen(isOpen ? null : i);
                    if (!isOpen) track('faq_opened', { index: i });
                  }}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left font-sans text-base font-semibold text-deep-navy"
                >
                  {f.q}
                  <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="faq-chevron h-4 w-4 shrink-0 text-logo-teal">
                    <path d="M3 6l5 5 5-5" />
                  </svg>
                </button>
              </h3>
              <div id={`faq-${i}`} data-open={isOpen} aria-hidden={!isOpen} className="faq-panel">
                <div>
                  <p className="px-4 pb-4 font-sans text-body">{f.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
