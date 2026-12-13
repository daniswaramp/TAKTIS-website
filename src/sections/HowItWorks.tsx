import type { CSSProperties } from 'react';
import { RevealGroup } from '../components/RevealGroup';
import { useContent } from '../i18n';

export function HowItWorks() {
  const { howItWorks: h } = useContent();

  return (
    <section id="cara-kerja" className="py-20 md:py-28">
      <RevealGroup className="mx-auto max-w-6xl px-6">
        <h2 className="reveal-item mb-12 text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-foreground sm:text-3xl">
          {h.title}
        </h2>

        <ol className="grid gap-10 md:grid-cols-3 md:gap-12">
          {h.steps.map((step, idx) => (
            <li
              key={step.title}
              style={{ '--stagger': idx + 1 } as CSSProperties}
              className="reveal-item space-y-3"
            >
              <span className="block font-mono text-xs font-medium text-accent">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="text-base leading-relaxed text-bodyText">{step.text}</p>
            </li>
          ))}
        </ol>
      </RevealGroup>
    </section>
  );
}
