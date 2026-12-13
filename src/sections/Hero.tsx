import { Link, useNavigate } from 'react-router-dom';
import { BrandIcon } from '../components/BrandIcon';
import { CrowdHeroStage } from '../components/CrowdHeroStage';
import { useContent, useLang } from '../i18n';
import { track, type EventName } from '../lib/analytics';
import { getContactOptions, type ContactOption } from '../lib/contact';
import { triggerRouteMorph } from '../lib/morph';
import { site } from '../site.config';

const event: Record<ContactOption['id'], EventName> = {
  whatsapp: 'whatsapp_clicked',
  booking: 'booking_clicked',
  form: 'form_clicked',
};

export function Hero() {
  const { lang } = useLang();
  const c = useContent();
  const { hero } = c;
  const navigate = useNavigate();
  const options = getContactOptions(site, c.contact);
  const waOption = options.find((o) => o.id === 'whatsapp') ?? options[0];

  return (
    <section className="hero-viewport-section relative flex w-full flex-col justify-between overflow-x-clip pt-3 pb-0 sm:pt-4 lg:pt-6">
      <div className="relative z-40 mx-auto max-w-4xl shrink-0 px-6 text-center">
        <h1 className="mx-auto mb-2.5 max-w-4xl text-3xl font-bold uppercase leading-[1.08] tracking-[-0.02em] text-foreground sm:text-5xl lg:text-[3.1rem] xl:text-[3.35rem]">
          <span className="sr-only">{hero.title}</span>
          <span aria-hidden="true" className="uppercase">
            {hero.titleLead}{' '}
            <span className="not-italic text-accent">{hero.titleHighlight}</span>
          </span>
        </h1>

        <p className="mx-auto mb-3 max-w-3xl text-base leading-relaxed text-bodyText sm:text-lg">
          {hero.lede}
        </p>

        <div className="mb-2 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            id="hero-cta-secondary"
            to="/kontak"
            data-cta-primary
            data-morph-cta="konsultasi-cta"
            onClick={(e) => {
              e.preventDefault();
              track('form_clicked', { where: 'hero' });
              void triggerRouteMorph({
                sourceEl: e.currentTarget,
                targetKey: 'konsultasi-cta',
                to: '/kontak',
                navigate,
              });
            }}
            className="btn-tactile hover-accent inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-accent px-8 py-2.5 text-base font-medium text-accentForeground shadow-ambient sm:w-auto"
          >
            <span data-morph-title>{hero.ctaSecondary}</span>
          </Link>
          {waOption && (
            <a
              href={waOption.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track(event[waOption.id], { where: 'hero' })}
              className="btn-tactile hover-surface inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-hairline bg-surface px-8 py-2.5 text-base font-medium text-foreground shadow-ambient sm:w-auto"
            >
              <BrandIcon id="whatsapp" className="h-[18px] w-[18px] shrink-0" />
              {hero.ctaPrimary}
            </a>
          )}
        </div>

        <p className="text-xs text-muted">{hero.note}</p>
      </div>

      <CrowdHeroStage
        interactions={hero.interactions}
        sellerBadge={lang === 'en' ? 'You' : 'Anda'}
        buyerBadge={hero.buyerBadge}
      />
    </section>
  );
}
