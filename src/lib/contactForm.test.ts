import { describe, expect, it } from 'vitest';
import { validateContactForm } from './contactForm';

const good = { name: 'Budi Santoso', email: 'budi@example.com', phone: '0812 3456 7890', message: 'Berapa biaya modul stok?' };

describe('validateContactForm', () => {
  it('accepts a complete form and trims the values', () => {
    const r = validateContactForm({ ...good, name: '  Budi Santoso ', message: ' Berapa biaya modul stok? ' });
    expect(r).toEqual({ ok: true, value: good });
  });

  it.each(['name', 'email', 'phone', 'message'] as const)('requires %s', (field) => {
    for (const blank of ['', '   ', undefined]) {
      const r = validateContactForm({ ...good, [field]: blank });
      expect(r).toEqual({ ok: false, errors: { [field]: 'required' } });
    }
  });

  it('rejects a malformed email', () => {
    for (const email of ['budi', 'budi@', 'budi@example', 'bu di@example.com']) {
      expect(validateContactForm({ ...good, email })).toEqual({ ok: false, errors: { email: 'invalid' } });
    }
  });

  it('accepts +62 and formatted phone numbers, rejects too short or lettered ones', () => {
    for (const phone of ['+62 812-3456-7890', '(021) 555 1234', '6281234567890']) {
      expect(validateContactForm({ ...good, phone }).ok).toBe(true);
    }
    for (const phone of ['12345', 'abcdefghij', '0812 3456 78xx']) {
      expect(validateContactForm({ ...good, phone })).toEqual({ ok: false, errors: { phone: 'invalid' } });
    }
  });

  it('rejects a question that is too short or too long', () => {
    expect(validateContactForm({ ...good, message: 'hi' })).toEqual({ ok: false, errors: { message: 'invalid' } });
    expect(validateContactForm({ ...good, message: 'x'.repeat(2001) })).toEqual({ ok: false, errors: { message: 'invalid' } });
  });

  it('reports every failing field at once', () => {
    const r = validateContactForm({});
    expect(r).toEqual({ ok: false, errors: { name: 'required', email: 'required', phone: 'required', message: 'required' } });
  });

  it('ignores non-string input instead of throwing', () => {
    expect(validateContactForm({ ...good, name: 42 as unknown as string })).toEqual({ ok: false, errors: { name: 'required' } });
  });
});
