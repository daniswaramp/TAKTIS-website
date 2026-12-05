import { useContent } from '../i18n';

export function Problem() {
  const { problem } = useContent();
  return (
    <section className="bg-slate-tint py-16">
      <div className="mx-auto max-w-4xl px-4">
        <h2 className="text-3xl">{problem.title}</h2>
        <ul className="mt-6 space-y-4">
          {problem.points.map((p) => (
            <li key={p} className="rounded-g2-md border border-border bg-white p-5 font-sans text-body">
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
