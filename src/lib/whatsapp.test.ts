import { describe, expect, it } from 'vitest';
import { buildWhatsAppUrl } from './whatsapp';

describe('buildWhatsAppUrl', () => {
  it('encodes the message', () => {
    expect(buildWhatsAppUrl('6287870851641', 'Halo TAKTIS & tim')).toBe(
      'https://wa.me/6287870851641?text=Halo%20TAKTIS%20%26%20tim',
    );
  });
  it('normalises local and international formats to 62…', () => {
    const want = buildWhatsAppUrl('6287870851641', 'x');
    expect(buildWhatsAppUrl('0878-7085 1641', 'x')).toBe(want);
    expect(buildWhatsAppUrl('+62 878 7085 1641', 'x')).toBe(want);
  });
});
