export const site = {
  name: 'TAKTIS',
  url: 'https://taktis.pages.dev',
  whatsapp: '6287870851641',
  bookingUrl: null as string | null,
  formUrl: null as string | null,
  contactEmail: null as string | null,
  turnstileSiteKey: '0x4AAAAAAGheBhLUC9DxYgGL' as string | null,
  locale: 'id-ID',
} as const;

export type Site = typeof site;
