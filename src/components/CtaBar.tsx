import { Link, useNavigate } from 'react-router-dom';
import { useContent } from '../i18n';
import { track } from '../lib/analytics';
import { getContactOptions } from '../lib/contact';
import { triggerRouteMorph } from '../lib/morph';
import { site } from '../site.config';
import { BrandIcon } from './BrandIcon';

export interface CtaBarWhatsApp {
  href: string;
  label: string;
  onClick?: () => void;
}

/** The consultation form is the main action; WhatsApp is the second option. `whatsapp` swaps in a
 *  page's own WhatsApp button (e.g. a sector's prefilled message), so the page doesn't show two. */
export function CtaBar({ whatsapp }: { whatsapp?: CtaBarWhatsApp } = {}) {
  const c = useContent();
  const navigate = useNavigate();
  const defaultWa = getContactOptions(site, c.contact)[0];
  const wa = whatsapp ?? { href: defaultWa.href, label: defaultWa.label, onClick: () => track('whatsapp_clicked', { where: 'cta' }) };

  return (
    <section aria-labelledby="cta-title" className="py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-6">
        <h2 id="cta-title" className="mb-4 text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-foreground sm:text-3xl">
          {c.cta.title}
        </h2>
        <p className="mb-8 max-w-xl text-base leading-relaxed text-bodyText sm:text-lg">{c.cta.text}</p>
        <div className="flex flex-col gap-3.5 sm:flex-row">
          <Link
            id="home-bottom-cta-kontak"
            to="/kontak"
            data-cta-primary
            data-bottom-cta="konsultasi-cta"
            data-morph-cta="konsultasi-cta"
            onClick={(e) => {
              e.preventDefault();
              track('form_clicked', { where: 'cta' });
              void triggerRouteMorph({
                sourceEl: e.currentTarget,
                targetKey: 'konsultasi-cta',
                to: '/kontak',
                navigate,
              });
            }}
            className="btn-tactile hover-accent inline-flex min-h-[48px] items-center justify-center rounded-full bg-accent px-8 py-3.5 text-base font-medium text-accentForeground shadow-ambient"
          >
            <span data-morph-title>{c.cta.secondary}</span>
          </Link>
          <a
            href={wa.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={wa.onClick}
            className="btn-tactile hover-surface inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-hairline bg-surface px-8 py-3.5 text-base font-medium text-foreground shadow-ambient"
          >
            <BrandIcon id="whatsapp" className="h-[18px] w-[18px] shrink-0" />
            {wa.label}
          </a>
        </div>
      </div>
    </section>
  );
}
