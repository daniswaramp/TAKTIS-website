import { useRef } from 'react';
import { useContent } from '../i18n';
import { prefersReducedMotion } from '../lib/motion';
import { useScrollProgress } from '../lib/useScrollProgress';

export function HowItWorks() {
  const { howItWorks: h } = useContent();
  const track = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const last = h.steps.length - 1;

  // The teal line grows as the steps scroll into view; each dot turns teal once the line reaches it.
  useScrollProgress((p) => {
    const value = prefersReducedMotion() ? 1 : p;
    if (line.current) line.current.style.transform = `scaleX(${value})`;
    track.current?.querySelectorAll<HTMLElement>('.step-dot').forEach((dot, i) => {
      dot.dataset.on = String(value >= i / last - 0.02);
    });
  }, track);

  return (
    <section id="cara-kerja" className="py-16">
      <div className="mx-auto max-w-6xl px-4">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-logo-teal">{h.eyebrow}</p>
        <h2 className="mt-2 text-3xl">{h.title}</h2>
        <div ref={track} className="relative mt-14">
          <span aria-hidden="true" className="absolute -top-6 left-[16.67%] right-[16.67%] hidden h-0.5 bg-border md:block" />
          <span
            ref={line}
            aria-hidden="true"
            style={{ transform: 'scaleX(0)' }}
            className="absolute -top-6 left-[16.67%] right-[16.67%] hidden h-0.5 origin-left bg-bright-teal md:block"
          />
          {h.steps.map((s, i) => (
            <span
              key={s.title}
              aria-hidden="true"
              data-on="false"
              style={{ left: `${(100 / (2 * h.steps.length)) * (1 + 2 * i)}%` }}
              className="step-dot absolute -top-[30px] hidden h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-white md:block"
            />
          ))}
          <ol className="stagger grid gap-5 md:grid-cols-3">
            {h.steps.map((s, i) => (
              <li key={s.title} className="spot rounded-g2-md border border-border bg-white p-6">
                <span aria-hidden="true" className="font-mono text-sm font-semibold text-logo-teal">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 text-xl">{s.title}</h3>
                <p className="mt-2 font-sans text-sm text-body">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
