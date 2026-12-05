import { content } from '../content';

const List = ({ title, items }: { title: string; items: string[] }) => (
  <div className="rounded-g2-md border border-border bg-white p-6">
    <h3 className="font-mono text-sm font-semibold uppercase tracking-wider text-accent-teal">{title}</h3>
    <ul className="mt-3 list-disc space-y-2 pl-5 font-sans text-body">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  </div>
);

export function CaseStudy() {
  const c = content.caseStudy;
  return (
    <section id="studi-kasus" className="mx-auto max-w-6xl px-4 py-16">
      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-teal">Studi kasus</p>
      <h2 className="mt-2 text-3xl">{c.title}</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <List title="Sebelum" items={c.before} />
        <List title="Sesudah" items={c.after} />
      </div>
      <p className="mt-4 font-sans text-sm text-body">{c.note}</p>
    </section>
  );
}
