import type { CSSProperties } from 'react';
import { RevealGroup } from '../components/RevealGroup';
import { useContent } from '../i18n';

export function Problem() {
  const { problem } = useContent();

  return (
    <section className="bg-gradient-to-b from-transparent via-surfaceTint/70 via-15% to-surfaceTint/70 py-20 md:py-28">
      <RevealGroup className="mx-auto max-w-4xl px-6">
        <h2 className="reveal-item mb-10 text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-foreground sm:text-3xl">
          {problem.title}
        </h2>
        <ul className="space-y-6">
          {problem.points.map((point, idx) => (
            <li
              key={point}
              style={{ '--stagger': idx + 1 } as CSSProperties}
              className="reveal-item border-l-2 border-accent/60 pl-5 text-base leading-relaxed text-bodyText sm:text-lg"
            >
              {point}
            </li>
          ))}
        </ul>
      </RevealGroup>
    </section>
  );
}
