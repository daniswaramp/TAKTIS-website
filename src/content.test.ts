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
  it('has 7 core modules with brand colors and titles plus 6 extension modules', () => {
    expect(content.modules.map((m) => m.code)).toEqual(['01', '02', '03', '04', '05', '06', '07']);
    content.modules.forEach((m, i) => {
      expect([m.fill, m.stroke]).toEqual(colors[m.code]);
      expect(m.title).toBe(titles[i]);
    });
    expect(content.extensionModules.map((m) => m.code)).toEqual(['08', '09', '10', '11', '12', '13']);
  });

  it('module icons exist under assets/iso', () => {
    content.modules.forEach((m) => expect(existsSync(`assets/iso/${m.icon}`)).toBe(true));
  });

  it('shows the starting prices matching the redesigned site', () => {
    expect(content.plans.map((p) => [p.name, p.priceFrom, p.priceNote])).toEqual([
      ['Spark', 'Mulai dari Rp 99rb', 'Kustom mulai Rp 249rb, sekali bayar'],
      ['Lite', 'Rp 499rb', 'Sekali bayar'],
      ['Starter', 'Rp 1.499.000', '+ Rp 99rb/bulan'],
      ['Growth', 'Rp 3.999.000', '+ Rp 249rb/bulan'],
      ['Enterprise', 'Mulai dari Rp 9.999.000', '+ Rp 999rb/bulan'],
    ]);
  });

  it('marks only Growth as most popular and lists VPS options per plan', () => {
    expect(content.plans.filter((p) => p.featured).map((p) => p.id)).toEqual(['growth']);
    expect(Object.fromEntries(content.plans.map((p) => [p.id, p.vps.map((v) => v.id)]))).toEqual({
      spark: [],
      lite: ['free'],
      starter: ['cloud'],
      growth: ['cloud', 'shared', 'dedicated'],
      enterprise: ['dedicated'],
    });
    // Each Growth backend carries its own price; the default (shared) matches the plan's headline price.
    const growth = content.plans.find((p) => p.id === 'growth')!;
    expect(growth.vps.map((v) => [v.id, v.priceFrom, v.priceNote])).toEqual([
      ['cloud', 'Rp 3.499.000', '+ Rp 149rb/bulan'],
      ['shared', 'Rp 3.999.000', '+ Rp 249rb/bulan'],
      ['dedicated', 'Rp 3.999.000', '+ Rp 449rb/bulan, VPS dihitung terpisah'],
    ]);
    const rec = growth.vps.find((v) => v.recommended)!;
    expect([rec.priceFrom, rec.priceNote]).toEqual([growth.priceFrom, growth.priceNote]);
    expect(JSON.stringify(content.plans)).not.toMatch(/free tier/i);
    content.plans.forEach((p) => {
      expect(p.examples.length).toBeGreaterThan(0);
      expect(p.pros.length).toBeGreaterThan(0);
      expect(p.cons.length).toBeGreaterThan(0);
    });
  });

  it('has 8 sectors across business, education and research groups', () => {
    expect(content.sectors).toHaveLength(8);
    expect(content.sectors.filter((s) => s.group === 'usaha')).toHaveLength(6);
    expect(content.sectors.filter((s) => s.group === 'pendidikan')).toHaveLength(1);
    expect(content.sectors.filter((s) => s.group === 'riset')).toHaveLength(1);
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
