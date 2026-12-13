import { useEffect, useState, type FormEvent } from 'react';
import { useContent, useLang } from '../i18n';
import { track } from '../lib/analytics';
import { FIELDS, validateContactForm, type Field, type FieldError } from '../lib/contactForm';
import { site } from '../site.config';
import { CheckIcon } from './Icons';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

const inputType: Record<Exclude<Field, 'message'>, string> = {
  name: 'text',
  email: 'email',
  phone: 'tel',
};
const autoComplete: Record<Exclude<Field, 'message'>, string> = {
  name: 'name',
  email: 'email',
  phone: 'tel',
};

export function ContactForm() {
  const f = useContent().contact.form;
  const { lang } = useLang();
  const [errors, setErrors] = useState<Partial<Record<Field, FieldError>>>({});
  const [status, setStatus] = useState<Status>('idle');

  useEffect(() => {
    if (!site.turnstileSiteKey || document.querySelector('script[data-turnstile]')) return;
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    s.async = true;
    s.dataset.turnstile = '';
    document.head.appendChild(s);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const result = validateContactForm(raw);
    if (!result.ok) {
      setErrors(result.errors);
      setStatus('idle');
      const first = FIELDS.find((k) => result.errors[k]);
      (form.elements.namedItem(first!) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...raw, ...result.value, lang }),
      });
      if (!res.ok) throw new Error('send failed');
      form.reset();
      setStatus('sent');
      track('question_sent', { where: 'contact' });
    } catch {
      setStatus('failed');
    } finally {
      (window as unknown as { turnstile?: { reset(): void } }).turnstile?.reset();
    }
  }

  const placeholderFor = (field: Field) => {
    if (field === 'name') return f.namePlaceholder;
    if (field === 'email') return f.emailPlaceholder;
    if (field === 'phone') return f.phonePlaceholder;
    return f.messagePlaceholder;
  };

  return (
    <div data-morph-target="konsultasi-cta" className="surface-card outer-squircle p-6 shadow-elevated sm:p-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 data-morph-title className="text-lg font-semibold text-foreground">{f.title}</h2>
        <span className="text-xs text-muted">
          <span className="font-medium text-rose-500">*</span> {f.requiredNote}
        </span>
      </div>

      <form noValidate onSubmit={onSubmit} aria-label={f.title} className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          {(['name', 'email', 'phone'] as const).map((field) => {
            const id = `contact-${field}`;
            const err = errors[field];
            return (
              <div key={field} className="relative">
                <span className="absolute start-3 top-0 z-10 -translate-y-1/2 bg-surface px-1.5 text-xs font-medium text-foreground">
                  <label htmlFor={id}>{f[field]}</label>
                  <span className="text-rose-500" aria-hidden="true"> *</span>
                </span>
                <input
                  id={id}
                  name={field}
                  type={inputType[field]}
                  autoComplete={autoComplete[field]}
                  required
                  maxLength={254}
                  placeholder={placeholderFor(field)}
                  aria-invalid={err ? true : undefined}
                  aria-describedby={err ? `${id}-error` : undefined}
                  className="inner-squircle min-h-[44px] w-full border border-hairline bg-background px-3.5 py-2.5 text-foreground placeholder:text-subtleText focus:border-accentHover focus:outline-none"
                />
                {err && (
                  <p id={`${id}-error`} className="mt-1.5 text-xs text-rose-500">
                    {err === 'required' ? f.errors.required : f.errors[field]}
                  </p>
                )}
              </div>
            );
          })}

          <div className="relative">
            <label
              htmlFor="contact-sector"
              className="absolute start-3 top-0 z-10 -translate-y-1/2 bg-surface px-1.5 text-xs font-medium text-foreground"
            >
              {f.sector}
            </label>
            <input
              id="contact-sector"
              name="sector"
              type="text"
              maxLength={120}
              placeholder={f.sectorPlaceholder}
              className="inner-squircle min-h-[44px] w-full border border-hairline bg-background px-3.5 py-2.5 text-foreground placeholder:text-subtleText focus:border-accentHover focus:outline-none"
            />
          </div>
        </div>

        <div className="relative">
          <span className="absolute start-3 top-0 z-10 -translate-y-1/2 bg-surface px-1.5 text-xs font-medium text-foreground">
            <label htmlFor="contact-message">{f.message}</label>
            <span className="text-rose-500" aria-hidden="true"> *</span>
          </span>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            maxLength={2000}
            placeholder={f.messagePlaceholder}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className="inner-squircle w-full border border-hairline bg-background px-3.5 py-3 text-foreground placeholder:text-subtleText focus:border-accentHover focus:outline-none"
          />
          {errors.message && (
            <p id="contact-message-error" className="mt-1.5 text-xs text-rose-500">
              {errors.message === 'required' ? f.errors.required : f.errors.message}
            </p>
          )}
        </div>

        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </div>

        {site.turnstileSiteKey && <div className="cf-turnstile" data-sitekey={site.turnstileSiteKey} />}

        <button
          type="submit"
          disabled={status === 'sending'}
          className="btn-tactile inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-accent px-8 py-3 text-base font-medium text-accentForeground shadow-ambient hover-accent disabled:opacity-60"
        >
          {status === 'sending' ? f.sending : f.submit}
        </button>

        {status === 'sent' && (
          <p role="status" className="flex items-center gap-2 text-sm font-medium text-accent">
            <CheckIcon className="h-4 w-4 shrink-0" />
            {f.success}
          </p>
        )}

        {status === 'failed' && (
          <p role="alert" className="text-sm font-medium text-rose-500">
            {f.failed}
          </p>
        )}

        <p className="text-xs text-muted">{f.privacy}</p>
      </form>
    </div>
  );
}
