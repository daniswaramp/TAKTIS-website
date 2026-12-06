import { BrandIcon } from '../components/BrandIcon';
import { ToolsStrip } from '../components/ToolsStrip';
import { useContent } from '../i18n';
import { track, type EventName } from '../lib/analytics';
import { assets } from '../lib/assets';
import { getContactOptions, type ContactOption } from '../lib/contact';
import { site } from '../site.config';

const event: Record<ContactOption['id'], EventName> = {
  whatsapp: 'whatsapp_clicked',
  booking: 'booking_clicked',
  form: 'form_clicked',
};

export function Hero() {
  const c = useContent();
  const { hero } = c;
  const label = (o: ContactOption) =>
    o.id === 'whatsapp' ? hero.ctaPrimary : o.id === 'booking' ? hero.ctaSecondary : o.label;
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
      <div className="min-w-0">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-logo-teal">{hero.eyebrow}</p>
        <h1 className="mt-3 text-4xl md:text-5xl">{hero.title}</h1>
        <p className="mt-4 font-sans text-lg font-medium text-body">{hero.lede}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {getContactOptions(site, c.contact).map((o, i) => (
            <a
              key={o.id}
              href={o.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track(event[o.id], { where: 'hero' })}
              className={`btn-micro inline-flex items-center gap-2 rounded-g2-sm px-5 py-3 font-sans text-sm font-bold ${i === 0 ? 'btn-shine bg-logo-teal text-white' : 'border border-border bg-white text-deep-navy'}`}
            >
              {o.id === 'whatsapp' && <BrandIcon id="whatsapp" className="h-4 w-4" />}
              {label(o)}
            </a>
          ))}
        </div>
        <p className="mt-3 font-sans text-sm text-body">{hero.note}</p>
        <ToolsStrip />
      </div>
      <img src={assets.heroHome} alt={c.ui.heroAlt} className="hero-float w-full" />
    </section>
  );
}
