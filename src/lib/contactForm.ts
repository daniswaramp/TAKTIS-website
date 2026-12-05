// Shared by the form (browser) and the Pages Function (server): one set of rules.
export const FIELDS = ['name', 'email', 'phone', 'message'] as const;
export type Field = (typeof FIELDS)[number];
export type FieldError = 'required' | 'invalid';
export type ContactInput = Record<Field, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s\-().]+$/;

const rules: Record<Field, (v: string) => boolean> = {
  name: (v) => v.length >= 2 && v.length <= 100,
  email: (v) => v.length <= 254 && EMAIL.test(v),
  phone: (v) => {
    const digits = v.replace(/\D/g, '').length;
    return PHONE.test(v) && digits >= 8 && digits <= 15;
  },
  message: (v) => v.length >= 5 && v.length <= 2000,
};

export type ValidationResult =
  | { ok: true; value: ContactInput }
  | { ok: false; errors: Partial<Record<Field, FieldError>> };

export function validateContactForm(input: Partial<Record<Field, unknown>>): ValidationResult {
  const value = {} as ContactInput;
  const errors: Partial<Record<Field, FieldError>> = {};
  for (const f of FIELDS) {
    const raw = input[f];
    const v = typeof raw === 'string' ? raw.trim() : '';
    value[f] = v;
    if (!v) errors[f] = 'required';
    else if (!rules[f](v)) errors[f] = 'invalid';
  }
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, value };
}
