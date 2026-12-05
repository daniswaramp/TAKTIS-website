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
  return (
    <section id="kontak" className="bg-deep-navy py-16">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <h1 className="!text-white text-3xl">{contact.title}</h1>
        <p className="mt-3 font-sans text-lg font-medium text-border">{contact.lede}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {getContactOptions(site, contact).map((o, i) => (
            <a
              key={o.id}
              href={o.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={o.label}
              onClick={() => track(event[o.id], { where: 'contact' })}
              className={`inline-flex items-center gap-2 rounded-g2-sm px-5 py-3 font-sans text-sm font-semibold ${i === 0 ? 'bg-bright-teal text-deep-navy' : 'border border-border text-white'}`}
            >
              {o.id === 'whatsapp' && <BrandIcon id="whatsapp" className="h-4 w-4" />}
              {o.label}
            </a>
          ))}
        </div>
        <ContactForm />
        <p className="mt-6 font-sans text-sm text-border">{contact.privacyNote}</p>
      </div>
    </section>
  );
}
