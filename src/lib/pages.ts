// One entry per main page. The scripts in scripts/ read every path literal here with a regex;
// keep comments free of path-like strings.
export const pages = [
  { id: 'beranda', path: '/' },
  { id: 'layanan', path: '/layanan' },
  { id: 'solusi', path: '/solusi' },
  { id: 'paket', path: '/paket' },
  { id: 'studi-kasus', path: '/studi-kasus' },
  { id: 'tentang', path: '/tentang' },
  { id: 'kontak', path: '/kontak' },
] as const;

export type PageId = (typeof pages)[number]['id'];

export const sectorPages = [
  { id: 'fnb-retail', path: '/solusi/fnb-retail' },
  { id: 'manufaktur-kecil', path: '/solusi/manufaktur-kecil' },
  { id: 'distribusi-logistik', path: '/solusi/distribusi-logistik' },
  { id: 'kreator-media', path: '/solusi/kreator-media' },
  { id: 'eksportir', path: '/solusi/eksportir' },
  { id: 'event-komunitas', path: '/solusi/event-komunitas' },
  { id: 'sekolah-pelatihan', path: '/solusi/sekolah-pelatihan' },
  { id: 'riset', path: '/solusi/riset' },
] as const;

export type SectorId = (typeof sectorPages)[number]['id'];

export const legalPages = [
  { id: 'privasi', path: '/privasi' },
  { id: 'syarat', path: '/syarat' },
  { id: 'cookie', path: '/cookie' },
  { id: 'hapus-data', path: '/hapus-data' },
] as const;

export type LegalPageId = (typeof legalPages)[number]['id'];

export type AnyPageId = PageId | SectorId | LegalPageId;
