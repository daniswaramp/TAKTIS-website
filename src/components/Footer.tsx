import { Link } from 'react-router-dom';
import { assets } from '../lib/assets';
import { getContactOptions } from '../lib/contact';
import { useContent } from '../i18n';
import { pages } from '../lib/pages';
import { site } from '../site.config';

export function Footer() {
  const c = useContent();
  const wa = getContactOptions(site, c.contact)[0];
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-8 md:flex-row md:items-center">
        <img src={assets.logoTagline} alt="TAKTIS" className="h-12 w-auto" />
        <nav aria-label={c.ui.footerNavLabel} className="flex flex-wrap gap-x-6 gap-y-2 font-sans text-sm font-medium text-body">
          {pages.map((p, i) => (
            <Link key={p.id} to={p.path} viewTransition className="link-micro hover:text-logo-teal">
              {c.ui.nav[i]}
            </Link>
          ))}
        </nav>
        <nav aria-label={c.sectorsSection.title} className="flex flex-wrap gap-x-4 gap-y-1 font-sans text-xs text-body md:max-w-sm">
          {c.sectors.map((s) => (
            <Link key={s.id} to={`/solusi/${s.id}`} viewTransition className="link-micro hover:text-logo-teal">
              {s.name}
            </Link>
          ))}
        </nav>
        <div className="font-mono text-xs text-body">
          <a href={wa.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-logo-teal underline">
            WhatsApp
          </a>
          <p className="mt-2">© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
