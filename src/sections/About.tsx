import { useContent } from '../i18n';

export function About() {
  const { about } = useContent();

  return (
    <section id="tentang" className="panel-enter py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h1 className="mb-12 text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-5xl">
          {about.title}
        </h1>

        <div className="mb-20 max-w-3xl space-y-6">
          {about.body.map((p) => (
            <p key={p} className="text-base leading-relaxed text-bodyText sm:text-lg">
              {p}
            </p>
          ))}
        </div>

        <div className="pt-12">
          <h2 className="mb-10 text-2xl font-semibold text-foreground">{about.pillarsTitle}</h2>
          <div className="grid gap-10 md:grid-cols-3">
            {about.pillars.map((pillar) => (
              <div key={pillar.title}>
                <h3 className="mb-2.5 text-lg font-semibold text-foreground">{pillar.title}</h3>
                <p className="text-base leading-relaxed text-bodyText">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
