import { useContent } from '../i18n';
import { assets } from '../lib/assets';

export function Services() {
  const c = useContent();
  return (
    <section id="layanan" className="mx-auto max-w-6xl px-4 py-16">
      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-logo-teal">{c.sections.services.eyebrow}</p>
      <h1 className="mt-2 text-3xl">{c.sections.services.title}</h1>
      <div className="stagger mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {c.modules.map((m) => (
          <article key={m.code} className="spot rounded-g2-md border border-border bg-white p-5">
            <img src={assets.modules[m.code]} alt={`${c.ui.moduleAlt} ${m.title}`} className="h-32 w-full object-contain" />
            <p className="mt-3 font-mono text-sm font-bold" style={{ color: m.stroke }}>{m.code}</p>
            <h3 className="mt-1 text-lg">{m.title}</h3>
            <p className="mt-2 font-sans text-sm text-body">{m.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
