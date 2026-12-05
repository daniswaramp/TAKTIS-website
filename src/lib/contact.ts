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
}): ContactOption[] {
  const out: ContactOption[] = [
    { id: 'whatsapp', label: 'Chat via WhatsApp', href: buildWhatsAppUrl(cfg.whatsapp, 'Halo TAKTIS, saya ingin berdiskusi tentang usaha saya.') },
  ];
  if (isHttps(cfg.bookingUrl)) out.push({ id: 'booking', label: 'Jadwalkan Konsultasi Gratis', href: cfg.bookingUrl });
  if (isHttps(cfg.formUrl)) out.push({ id: 'form', label: 'Isi Formulir', href: cfg.formUrl });
  return out;
}
