import { Link, useNavigate } from 'react-router-dom';
import { useContent } from '../i18n';
import { track } from '../lib/analytics';
import { getContactOptions } from '../lib/contact';
import { triggerRouteMorph } from '../lib/morph';
import { site } from '../site.config';
import { BrandIcon } from './BrandIcon';

export function CtaBar() {
  const c = useContent();
  const navigate = useNavigate();
  const wa = getContactOptions(site, c.contact)[0];

  return (
    <section aria-labelledby="cta-title" className="py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-6">
        <h2 id="cta-title" className="mb-4 text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-foreground sm:text-3xl">
          {c.cta.title}
        </h2>
        <p className="mb-8 max-w-xl text-base leading-relaxed text-bodyText sm:text-lg">{c.cta.text}</p>
        <div className="flex flex-col gap-3.5 sm:flex-row">
          <a
            href={wa.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('whatsapp_clicked', { where: 'cta' })}
            className="btn-tactile hover-accent inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-accent px-8 py-3.5 text-base font-medium text-accentForeground shadow-ambient"
          >
            <BrandIcon id="whatsapp" className="h-[18px] w-[18px] shrink-0" />
            {wa.label}
          </a>
          <Link
            id="home-bottom-cta-kontak"
            to="/kontak"
            data-bottom-cta="konsultasi-cta"
            data-morph-cta="konsultasi-cta"
            data-morph-title
            onClick={(e) => {
              e.preventDefault();
              void triggerRouteMorph({
                sourceEl: e.currentTarget,
                targetKey: 'konsultasi-cta',
                to: '/kontak',
                navigate,
              });
            }}
            className="btn-tactile hover-surface inline-flex min-h-[48px] items-center justify-center rounded-full border border-hairline bg-surface px-8 py-3.5 text-base font-medium text-foreground shadow-ambient"
          >
            {c.cta.secondary}
          </Link>
        </div>
      </div>
    </section>
  );
}
