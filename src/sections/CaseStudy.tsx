import { useContent } from '../i18n';

const List = ({ title, items }: { title: string; items: string[] }) => (
  <div className="rounded-g2-md border border-border bg-white p-6">
    <h3 className="font-mono text-sm font-semibold uppercase tracking-wider text-logo-teal">{title}</h3>
    <ul className="mt-3 list-disc space-y-2 pl-5 font-sans text-body">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  </div>
);

export function CaseStudy() {
  const c = useContent().caseStudy;
  return (
    <section id="studi-kasus" className="mx-auto max-w-6xl px-4 py-16">
      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-logo-teal">{c.eyebrow}</p>
      <h2 className="mt-2 text-3xl">{c.title}</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <List title={c.beforeLabel} items={c.before} />
        <List title={c.afterLabel} items={c.after} />
      </div>
      {c.screenshots.length > 0 && (
        <div className="mt-10">
          <h3 className="text-xl">{c.screenshotsTitle}</h3>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {c.screenshots.map((s) => (
              <figure key={s.src} className="overflow-hidden rounded-g2-md border border-border bg-white">
                <img src={s.src} alt={s.alt} loading="lazy" className="w-full" />
                <figcaption className="px-4 py-3 font-sans text-sm text-body">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
      <p className="mt-4 font-sans text-sm text-body">{c.note}</p>
    </section>
  );
}
