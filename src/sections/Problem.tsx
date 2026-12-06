import { useContent } from '../i18n';
import { assets } from '../lib/assets';

export function Problem() {
  const { problem } = useContent();
  return (
    <section className="overflow-x-clip py-16">
      <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 md:grid-cols-[1fr_19rem]">
        <div>
          <h2 className="text-3xl">{problem.title}</h2>
          <ul className="mt-6 space-y-4">
            {problem.points.map((p) => (
              <li key={p} className="rounded-g2-md border border-border bg-white p-5 font-sans text-body">
                {p}
              </li>
            ))}
          </ul>
        </div>
        {/* Decorative: a cut-out with a soft glow behind it, so it sits on the page instead of in a box. */}
        <div className="relative mx-auto flex w-full max-w-xs justify-center">
          <span aria-hidden="true" className="mascot-glow" />
          <img src={assets.mascotChart} alt="" width={720} height={684} loading="lazy" className="mascot-chart hero-float relative w-full" />
        </div>
      </div>
    </section>
  );
}
