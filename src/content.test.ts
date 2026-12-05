import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { content } from './content';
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

  it('shows the agreed price ranges', () => {
    expect(content.plans.map((p) => p.priceRange)).toEqual([
      'Rp 500rb–1,2jt',
      'Rp 2,5jt–3,5jt',
      'Rp 5,4jt–7,5jt',
    ]);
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
