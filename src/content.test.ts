import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { content } from './content';
import { sectorIds } from './lib/sectorIds';
import { leaks } from './testing/forbidden';

const colors: Record<string, [string, string]> = {
  '01': ['#38BDF8', '#0369A1'],
  '02': ['#818CF8', '#4338CA'],
  '03': ['#14B8A6', '#0F766E'],
  '04': ['#FBBF24', '#B45309'],
  '05': ['#34D399', '#047857'],
  '06': ['#A78BFA', '#6D28D9'],
  '07': ['#FB7185', '#BE123C'],
};
const titles = [
  'Gudang & Stok',
  'Produksi & Perakitan',
  'Integrasi Web & API',
  'Penjualan & Pesanan',
  'Otomatisasi Konten',
  'CRM & Database',
  'Chatbot AI & Layanan',
];

describe('content', () => {
  it('has 7 modules with brand colors and titles', () => {
    expect(content.modules.map((m) => m.code)).toEqual(['01', '02', '03', '04', '05', '06', '07']);
    content.modules.forEach((m, i) => {
      expect([m.fill, m.stroke]).toEqual(colors[m.code]);
      expect(m.title).toBe(titles[i]);
    });
  });

  it('module icons exist under assets/iso', () => {
    content.modules.forEach((m) => expect(existsSync(`assets/iso/${m.icon}`)).toBe(true));
  });

  it('shows the agreed start-from prices', () => {
    expect(content.plans.map((p) => p.priceFrom)).toEqual([
      'Mulai dari Rp 499rb',
      'Mulai dari Rp 1,999jt',
      'Mulai dari Rp 3,999jt',
    ]);
  });

  it('has 6 extension modules (08-13) with existing icons', () => {
    expect(content.extensionModules.map((m) => m.code)).toEqual(['08', '09', '10', '11', '12', '13']);
    content.extensionModules.forEach((m) => expect(existsSync(`assets/iso/${m.icon}`)).toBe(true));
  });

  it('has one page-ready sector per id, each using known module codes', () => {
    const codes = new Set<string>([...content.modules, ...content.extensionModules].map((m) => m.code));
    expect(content.sectors.map((s) => s.id)).toEqual([...sectorIds]);
    content.sectors.forEach((s) => {
      s.modules.forEach((code) => expect(codes.has(code)).toBe(true));
      expect(s.pain.length).toBe(3);
      expect(s.scenario.before.length).toBe(3);
      expect(s.scenario.after.length).toBe(3);
    });
  });

  it('no longer advertises the monthly retainer price anywhere', () => {
    expect(JSON.stringify(content)).not.toMatch(/400\s?rb|retainer/i);
  });

  it('has at least 6 FAQ entries', () => {
    expect(content.faq.length).toBeGreaterThanOrEqual(6);
  });

  it('speaks as "kami" in About', () => {
    expect(content.about.title).toBe('Tentang kami');
    expect(content.about.body.join(' ')).not.toMatch(/\bsaya\b/i);
    expect(content.about.body.join(' ')).toMatch(/\bkami\b/i);
  });

  it('leaves About name and photo unset until supplied', () => {
    expect(content.about.name).toBeNull();
    expect(content.about.photo).toBeNull();
  });

  it('contains no confidential terms', () => {
    expect(leaks(JSON.stringify(content))).toEqual([]);
  });
});
