import { BrandIcon } from '../components/BrandIcon';
import { ContactForm } from '../components/ContactForm';
import { useContent } from '../i18n';
import { track, type EventName } from '../lib/analytics';
import { getContactOptions, type ContactOption } from '../lib/contact';
import { site } from '../site.config';

const event: Record<ContactOption['id'], EventName> = {
  whatsapp: 'whatsapp_clicked',
  booking: 'booking_clicked',
  form: 'form_clicked',
};

export function Contact() {
  const { contact } = useContent();
  const options = getContactOptions(site, contact);

  return (
    <section id="kontak" className="panel-enter py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-3xl space-y-4">
          <h1 className="text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-5xl">
            {contact.title}
          </h1>
          <p className="text-base leading-relaxed text-bodyText sm:text-lg">{contact.lede}</p>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h2 className="mb-1 text-base font-semibold text-foreground">{contact.whatsappTitle}</h2>
              <p className="mb-3 text-sm text-muted">{contact.whatsappHint}</p>
              <div className="flex flex-wrap gap-3">
                {options.map((o, i) => (
                  <a
                    key={o.id}
                    href={o.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={o.label}
                    onClick={() => track(event[o.id], { where: 'contact' })}
                    className={`btn-tactile inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-7 py-2.5 text-sm font-medium ${
                      i === 0
                        ? 'bg-accent text-accentForeground shadow-ambient hover-accent'
                        : 'border border-hairline bg-surface text-foreground shadow-ambient hover-surface'
                    }`}
                  >
                    {o.id === 'whatsapp' && <BrandIcon id="whatsapp" className="h-4 w-4 shrink-0" />}
                    {o.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <h2 className="mb-1 text-base font-semibold text-foreground">{contact.privacyTitle}</h2>
              <p className="text-sm leading-relaxed text-bodyText">{contact.privacyNote}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
