// The one list of sector ids. Used by the content types, the contact form (client and Pages Function)
// and checked against src/lib/pages.ts (sectorPages) by src/lib/pages.test.ts.
export const sectorIds = [
  'fnb-retail',
  'manufaktur-kecil',
  'distribusi-logistik',
  'kreator-media',
  'eksportir',
  'event-komunitas',
  'sekolah-pelatihan',
  'riset',
] as const;

export type SectorId = (typeof sectorIds)[number];

// Optional field on the contact form: a known sector id, "lainnya" (other) or empty.
export const SECTOR_OTHER = 'lainnya';

export function sanitizeSector(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const v = raw.trim();
  return v === SECTOR_OTHER || (sectorIds as readonly string[]).includes(v) ? v : '';
}
