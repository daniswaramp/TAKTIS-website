export const site = {
  name: 'TAKTIS',
  url: 'https://taktis.pages.dev',
  whatsapp: '6287870851641',
  bookingUrl: null as string | null,
  formUrl: null as string | null,
  contactEmail: null as string | null,
  turnstileSiteKey: '0x4AAAAAAGheBhLUC9DxYgGL' as string | null,
  locale: 'id-ID',
  // TODO(Danis): paste the LinkedIn profile URL. While null, the footer shows the icon without a link.
  instagramUrl: 'https://instagram.com/taktis.solution/' as string | null,
  linkedinUrl: null as string | null,
} as const;

export type Site = typeof site;
