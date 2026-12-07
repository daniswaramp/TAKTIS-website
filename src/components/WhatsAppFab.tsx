import { useContent } from '../i18n';
import { BrandIcon } from './BrandIcon';
import { track } from '../lib/analytics';
import { getContactOptions } from '../lib/contact';
import { site } from '../site.config';

// The header's WhatsApp button is desktop-only, so phones get this floating one.
export function WhatsAppFab() {
  const { contact } = useContent();
  const wa = getContactOptions(site, contact)[0];
  return (
    <a
      href={wa.href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('whatsapp_clicked', { where: 'fab' })}
      className="fab-pulse fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-logo-teal px-5 py-3 font-sans text-sm font-bold text-white shadow-lg md:hidden"
    >
      <BrandIcon id="whatsapp" className="h-5 w-5" />
      {wa.label}
    </a>
  );
}
