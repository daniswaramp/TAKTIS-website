import { Link } from 'react-router-dom';
import { useContent } from '../i18n';
import { track } from '../lib/analytics';
import { getContactOptions } from '../lib/contact';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { site } from '../site.config';
import { BrandIcon } from './BrandIcon';

// Closes every page except Kontak: WhatsApp first, the question form second.
export function CtaBar({ sector }: { sector?: string } = {}) {
  const c = useContent();
  const wa = getContactOptions(site, c.contact)[0];
  // On a sector page the WhatsApp message and the form link mention that sector.
  const item = sector ? c.sectors.find((s) => s.id === sector) : undefined;
  const waHref = item ? buildWhatsAppUrl(site.whatsapp, item.waMessage) : wa.href;
  const formTo = item ? `/kontak?sektor=${item.id}` : '/kontak';
  return (
    <section aria-labelledby="cta-title" className="py-16">
      <div className="mx-auto max-w-5xl px-4">
        <div className="cta-wrap">
          <div className="cta-ambient" aria-hidden="true" />
          <div className="cta-banner grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 id="cta-title" className="text-2xl sm:text-3xl">
                {c.cta.title}
              </h2>
              <p className="mt-3 font-sans text-base text-body">{c.cta.text}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('whatsapp_clicked', item ? { where: 'cta', sector: item.id } : { where: 'cta' })}
                className="btn-micro btn-shine inline-flex items-center gap-2 rounded-g2-sm bg-logo-teal px-5 py-3 font-sans text-sm font-bold text-white"
              >
                <BrandIcon id="whatsapp" className="h-4 w-4" />
                {wa.label}
              </a>
              <Link
                to={formTo}
                viewTransition
                className="btn-micro inline-flex items-center rounded-g2-sm border border-border bg-white px-5 py-3 font-sans text-sm font-bold text-deep-navy"
              >
                {c.cta.secondary}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
