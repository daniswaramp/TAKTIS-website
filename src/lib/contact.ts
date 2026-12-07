import { content } from '../content';
import { buildWhatsAppUrl } from './whatsapp';

export type ContactOption = { id: 'whatsapp' | 'booking' | 'form'; label: string; href: string };

const isHttps = (u: string | null): u is string => {
  if (!u) return false;
  try {
    return new URL(u).protocol === 'https:';
  } catch {
    return false;
  }
};

export function getContactOptions(cfg: {
  whatsapp: string;
  bookingUrl: string | null;
  formUrl: string | null;
}, text: { labels: Record<ContactOption['id'], string>; waMessage: string } = content.contact): ContactOption[] {
  const out: ContactOption[] = [
    { id: 'whatsapp', label: text.labels.whatsapp, href: buildWhatsAppUrl(cfg.whatsapp, text.waMessage) },
  ];
  if (isHttps(cfg.bookingUrl)) out.push({ id: 'booking', label: text.labels.booking, href: cfg.bookingUrl });
  if (isHttps(cfg.formUrl)) out.push({ id: 'form', label: text.labels.form, href: cfg.formUrl });
  return out;
}
