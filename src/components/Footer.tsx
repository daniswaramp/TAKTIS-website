import { assets } from '../lib/assets';
import { getContactOptions } from '../lib/contact';
import { useContent } from '../i18n';
import { site } from '../site.config';

export function Footer() {
  const wa = getContactOptions(site, useContent().contact)[0];
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 md:flex-row md:items-center">
        <img src={assets.logoTagline} alt="TAKTIS" className="h-12 w-auto" />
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
