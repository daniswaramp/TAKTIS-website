import { useState } from 'react';
import { PlusIcon } from '../components/Icons';
import { useContent } from '../i18n';
import { track } from '../lib/analytics';

export function Faq() {
  const c = useContent();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number, q: string) => {
    const next = openIdx === idx ? null : idx;
    setOpenIdx(next);
    if (next !== null) track('faq_opened', { q });
  };

  return (
    <section id="faq" className="bg-surfaceTint/70 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="mb-10 text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-foreground sm:text-3xl">
          {c.sections.faq.title}
        </h2>

        <div className="w-full -space-y-px">
          {c.faq.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden border border-hairline bg-surface first:rounded-t-xl last:rounded-b-xl"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  onClick={() => toggle(idx, item.q)}
                  className="hover-surface flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors"
                >
                  <span className="text-base font-medium text-foreground">{item.q}</span>
                  <PlusIcon
                    className={`h-4 w-4 shrink-0 text-muted transition-transform duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                  />
                </button>
                <div
                  id={`faq-panel-${idx}`}
                  data-open={isOpen ? 'true' : 'false'}
                  aria-hidden={!isOpen}
                  className="faq-accordion-grid"
                >
                  <div className="faq-accordion-inner">
                    <div className="border-t border-hairline bg-surfaceTint/40 px-5 py-4">
                      <p className="text-sm leading-relaxed text-bodyText sm:text-base">{item.a}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
