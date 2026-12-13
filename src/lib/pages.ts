import type { ModuleCode } from '../data/moduleDemos';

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

export const modulePages: readonly { id: `modul-${ModuleCode}`; code: ModuleCode; path: string }[] = [
  { id: 'modul-01', code: '01', path: '/layanan/01' },
  { id: 'modul-02', code: '02', path: '/layanan/02' },
  { id: 'modul-03', code: '03', path: '/layanan/03' },
  { id: 'modul-04', code: '04', path: '/layanan/04' },
  { id: 'modul-05', code: '05', path: '/layanan/05' },
  { id: 'modul-06', code: '06', path: '/layanan/06' },
  { id: 'modul-07', code: '07', path: '/layanan/07' },
] as const;

export type ModulePageId = (typeof modulePages)[number]['id'];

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

export type AnyPageId = PageId | ModulePageId | SectorId | LegalPageId;
