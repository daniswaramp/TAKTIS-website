export const site = {
  name: 'TAKTIS',
  url: 'https://taktis.pages.dev',
  whatsapp: '6287870851641',
  bookingUrl: null as string | null,
  formUrl: null as string | null,
  contactEmail: null as string | null,
  turnstileSiteKey: '0x4AAAAAAGheBhLUC9DxYgGL' as string | null,
  locale: 'id-ID',
  // Base URL of the assistant's files on Cloudflare R2 (runtime under /ort/, model under /models/).
  // null keeps the local AI option hidden; keyword matching still works. See scripts/llm-assets.mjs.
  llmBaseUrl: null as string | null,
  // Key of the model in src/lib/assistant/models.json that the local AI loads.
  llmModel: 'gemma-3-270m',
} as const;

export type Site = typeof site;
