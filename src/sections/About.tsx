import { useContent } from '../i18n';
import { assets } from '../lib/assets';

// Three sections that are direct children of <main>, like the other pages (scroll snap and reveal rely on it).
export function About() {
  const { about } = useContent();
  return (
    <>
      <section id="tentang" className="overflow-x-clip py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-logo-teal">{about.eyebrow}</p>
            <h1 className="mt-2 text-4xl md:text-5xl">{about.title}</h1>
            {about.photo && (
              <img src={about.photo} alt={about.name ? `Foto ${about.name}` : 'Foto pendiri TAKTIS'} className="mt-6 h-32 w-32 rounded-g2-lg object-cover" />
            )}
            {about.name && <p className="mt-3 font-sans font-semibold text-deep-navy">{about.name}</p>}
            <div className="mt-5 space-y-4 font-sans text-lg text-body">
              <p>{about.body[0]}</p>
              <p>{about.body[1]}</p>
            </div>
          </div>
          {/* The mascot is a cut-out, so it sits straight on the page: a soft glow behind it and a blurred
              shadow under its feet tie it to the background instead of a pasted picture box. */}
          <div className="relative mx-auto flex w-full max-w-sm justify-center pb-6 pt-14">
            <span aria-hidden="true" className="mascot-glow" />
            <span aria-hidden="true" className="mascot-ring" />
            <p className="mascot-bubble fade-up font-sans text-deep-navy">{about.bubble}</p>
            <img src={assets.mascot} alt={about.mascotAlt} width={640} height={1025} className="hero-float relative w-60 md:w-72" />
            <span aria-hidden="true" className="mascot-shadow" />
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl">{about.pillarsTitle}</h2>
          <ol className="stagger mt-8 grid gap-5 md:grid-cols-3">
            {about.pillars.map((p, i) => (
              <li key={p.title} className="spot rounded-g2-md border border-border bg-white p-6">
                <span aria-hidden="true" className="font-mono text-sm font-semibold text-logo-teal">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 text-xl">{p.title}</h3>
                <p className="mt-2 font-sans text-sm text-body">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-6xl px-4">
          <div className="about-promise rounded-g2-lg bg-deep-navy px-6 py-10 md:px-12">
            <p className="max-w-3xl font-display text-2xl font-bold leading-snug text-white md:text-3xl">{about.body[2]}</p>
          </div>
        </div>
      </section>
    </>
  );
}
