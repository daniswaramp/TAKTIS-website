import { Link } from 'react-router-dom';
import { useContent } from '../i18n';
import { getContactOptions } from '../lib/contact';
import { legalPages, pages } from '../lib/pages';
import { site } from '../site.config';
import { BrandIcon } from './BrandIcon';
import { useConsentBanner } from './ConsentBanner';
import { InstagramLogoIcon, LinkedinLogoIcon, TaktisWordmark } from './Icons';

const SOCIAL_LINKS = [
  { id: 'instagram', label: 'Instagram', Icon: InstagramLogoIcon, url: () => site.instagramUrl ?? null },
  { id: 'linkedin', label: 'LinkedIn', Icon: LinkedinLogoIcon, url: () => site.linkedinUrl ?? null },
] as const;

const SITE_MAP_IDS = ['layanan', 'solusi', 'paket', 'studi-kasus', 'tentang', 'kontak'] as const;

export function Footer() {
  const c = useContent();
  const { openBanner } = useConsentBanner();
  const wa = getContactOptions(site, c.contact)[0];

  const legalLabels: Record<(typeof legalPages)[number]['id'], string> = {
    privasi: c.legal.privasi.title,
    syarat: c.legal.syarat.title,
    cookie: c.legal.cookie.title,
    'hapus-data': c.legal['hapus-data'].title,
  };

  return (
    <footer className="glass-surface mt-20 py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <Link to="/" viewTransition aria-label="TAKTIS, ke beranda" className="inline-flex items-center">
              <TaktisWordmark className="h-10 w-auto" />
            </Link>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={wa.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="btn-tactile inline-flex h-11 min-h-[44px] w-11 min-w-[44px] items-center justify-center rounded-lg border border-hairline bg-surface text-foreground hover-surface"
              >
                <BrandIcon id="whatsapp" className="h-5 w-5" />
              </a>
              {SOCIAL_LINKS.map(({ id, label, Icon, url }) => {
                // TODO(Danis): set instagramUrl / linkedinUrl in src/site.config.ts. Until then the
                // icon shows but the link does nothing.
                const href = url();
                return (
                  <a
                    key={id}
                    href={href ?? '#'}
                    target={href ? '_blank' : undefined}
                    rel={href ? 'noopener noreferrer' : undefined}
                    aria-disabled={href ? undefined : true}
                    onClick={href ? undefined : (e) => e.preventDefault()}
                    aria-label={label}
                    data-social={id}
                    className="footer-social btn-tactile inline-flex h-11 min-h-[44px] w-11 min-w-[44px] items-center justify-center rounded-lg border border-hairline bg-surface text-foreground hover-surface"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="mb-4 text-sm font-semibold text-foreground">{c.ui.footerNavLabel}</h4>
            <nav aria-label={c.ui.footerNavLabel}>
              <ul className="space-y-2.5">
                {SITE_MAP_IDS.map((id) => {
                  const idx = pages.findIndex((p) => p.id === id);
                  const page = pages[idx];
                  return (
                    <li key={id}>
                      <Link to={page.path} viewTransition className="text-sm text-muted transition-colors hover-text">
                        {c.ui.nav[idx]}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="md:col-span-4">
            <h4 className="mb-4 text-sm font-semibold text-foreground">{c.ui.footerLegalLabel}</h4>
            <ul className="space-y-2.5">
              {legalPages.map((lp) => (
                <li key={lp.id}>
                  <Link to={lp.path} viewTransition className="text-sm text-muted transition-colors hover-text">
                    {legalLabels[lp.id]}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={openBanner}
                  className="text-sm text-muted transition-colors hover-text"
                >
                  {c.ui.cookieSettings}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-4 text-xs text-subtleText sm:flex-row sm:items-center">
          <p>{c.ui.copyright}</p>
          <p>{c.ui.footerTagline}</p>
        </div>
      </div>
    </footer>
  );
}
