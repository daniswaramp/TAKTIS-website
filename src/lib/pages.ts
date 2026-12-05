// One entry per page. The order is the order of the nav labels in content (ui.nav).
export const pages = [
  { id: 'beranda', path: '/' },
  { id: 'layanan', path: '/layanan' },
  { id: 'paket', path: '/paket' },
  { id: 'studi-kasus', path: '/studi-kasus' },
  { id: 'tentang', path: '/tentang' },
  { id: 'kontak', path: '/kontak' },
] as const;

export type PageId = (typeof pages)[number]['id'];
