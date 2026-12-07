// One entry per top-level page. The order is the order of the nav labels in content (ui.nav).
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

// One entry per sector page, written out as literals: the two build scripts in scripts/ read every path
// in this file with a regex, so do not compute them and keep this comment free of path-like text.
// src/lib/pages.test.ts keeps the ids in step with sectorIds.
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
