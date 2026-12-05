import { describe, expect, it } from 'vitest';
import { getContactOptions } from './contact';

const base = { whatsapp: '6287870851641', bookingUrl: null, formUrl: null };

describe('getContactOptions', () => {
  it('returns only WhatsApp when booking and form are unset', () => {
    expect(getContactOptions(base).map((o) => o.id)).toEqual(['whatsapp']);
  });
  it('adds booking then form for valid https URLs', () => {
    const o = getContactOptions({ ...base, bookingUrl: 'https://cal.example/x', formUrl: 'https://forms.example/y' });
    expect(o.map((x) => x.id)).toEqual(['whatsapp', 'booking', 'form']);
    expect(o[1].href).toBe('https://cal.example/x');
  });
  it.each(['http://x.example', 'javascript:alert(1)', '', 'not a url'])('ignores %s', (bad) => {
    expect(getContactOptions({ ...base, bookingUrl: bad, formUrl: bad }).map((o) => o.id)).toEqual(['whatsapp']);
  });
});
