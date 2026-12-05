import { useContent } from '../i18n';

export function About() {
  const { about } = useContent();
  return (
    <section id="tentang" className="bg-slate-tint py-16">
      <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 md:flex-row">
        {about.photo && <img src={about.photo} alt={about.name ? `Foto ${about.name}` : 'Foto pendiri TAKTIS'} className="h-40 w-40 rounded-g2-lg object-cover" />}
        <div>
          <h2 className="text-3xl">{about.title}</h2>
          {about.name && <p className="mt-1 font-sans font-semibold text-deep-navy">{about.name}</p>}
          <div className="mt-4 space-y-4 font-sans text-body">
            {about.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
