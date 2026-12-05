import { useContent } from '../i18n';

export function HowItWorks() {
  const { howItWorks: h } = useContent();
  return (
    <section id="cara-kerja" className="py-16">
      <div className="mx-auto max-w-6xl px-4">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-logo-teal">{h.eyebrow}</p>
        <h2 className="mt-2 text-3xl">{h.title}</h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {h.steps.map((s, i) => (
            <li key={s.title} className="rounded-g2-md border border-border bg-white p-6">
              <span aria-hidden="true" className="font-mono text-sm font-semibold text-logo-teal">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-2 text-xl">{s.title}</h3>
              <p className="mt-2 font-sans text-sm text-body">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
