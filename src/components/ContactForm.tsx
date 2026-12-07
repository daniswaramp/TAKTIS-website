import { useEffect, useState, type FormEvent } from 'react';
import { useContent, useLang } from '../i18n';
import { track } from '../lib/analytics';
import { FIELDS, validateContactForm, type Field, type FieldError } from '../lib/contactForm';
import { SECTOR_OTHER, sanitizeSector } from '../lib/sectorIds';
import { site } from '../site.config';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

const inputClass = 'field-input w-full rounded-g2-sm border border-border bg-white px-3 py-2 font-sans text-base text-deep-navy';
const inputType: Record<Exclude<Field, 'message'>, string> = { name: 'text', email: 'email', phone: 'tel' };
const autoComplete: Record<Exclude<Field, 'message'>, string> = { name: 'name', email: 'email', phone: 'tel' };

export function ContactForm() {
  const c = useContent();
  const f = c.contact.form;
  const { lang } = useLang();
  const [errors, setErrors] = useState<Partial<Record<Field, FieldError>>>({});
  const [status, setStatus] = useState<Status>('idle');
  // Optional. A sector page links here with ?sektor=<id> so the field is already chosen.
  const [sector, setSector] = useState('');
  useEffect(() => {
    setSector(sanitizeSector(new URLSearchParams(window.location.search).get('sektor')));
  }, []);

  // Cloudflare's spam check: only loaded when a site key is configured.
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
        body: JSON.stringify({ ...raw, ...result.value, sector: sanitizeSector(raw.sector), lang }),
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

  return (
    <div className="mt-10 rounded-g2-lg bg-white p-6 text-left md:p-8">
      <h3 className="font-display text-2xl font-extrabold text-deep-navy">{f.title}</h3>
      <p className="mt-2 font-sans text-base text-body">{f.lede}</p>
      <form noValidate onSubmit={onSubmit} aria-label={f.title} className="mt-6 grid gap-4">
        <p className="font-sans text-sm text-body">{f.requiredNote}</p>
        {FIELDS.map((field) => {
          const id = `contact-${field}`;
          const err = errors[field];
          const shared = {
            id,
            name: field,
            required: true,
            className: inputClass,
            'aria-invalid': err ? true : undefined,
            'aria-describedby': err ? `${id}-error` : undefined,
          } as const;
          return (
            <div key={field}>
              <div className="field">
                {field === 'message' ? (
                  <textarea {...shared} rows={4} maxLength={2000} placeholder=" " />
                ) : (
                  <input {...shared} type={inputType[field]} autoComplete={autoComplete[field]} maxLength={254} placeholder=" " />
                )}
                <label htmlFor={id} className="field-label font-sans text-base">
                  {f[field]}
                </label>
              </div>
              {err && (
                <p id={`${id}-error`} className="fade-up mt-1 font-sans text-sm text-red-700">
                  {err === 'required' ? f.errors.required : f.errors[field]}
                </p>
              )}
            </div>
          );
        })}
        <div>
          <label htmlFor="contact-sector" className="font-sans text-sm font-semibold text-deep-navy">
            {f.sector.label}
          </label>
          <select
            id="contact-sector"
            name="sector"
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className={`${inputClass} mt-1`}
          >
            <option value="">{f.sector.none}</option>
            {c.sectors.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
            <option value={SECTOR_OTHER}>{f.sector.other}</option>
          </select>
        </div>
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </div>
        {site.turnstileSiteKey && <div className="cf-turnstile" data-sitekey={site.turnstileSiteKey} />}
        <div>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn-micro btn-shine rounded-g2-sm bg-logo-teal px-5 py-3 font-sans text-sm font-semibold text-white disabled:opacity-60"
          >
            {status === 'sending' && <span className="spinner" aria-hidden="true" />}
            {status === 'sending' ? f.sending : f.submit}
          </button>
        </div>
        {status === 'sent' && (
          <p role="status" className="fade-up flex items-center gap-2 font-sans text-sm font-semibold text-logo-teal">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="draw-check h-5 w-5">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            {f.success}
          </p>
        )}
        {status === 'failed' && (
          <p role="alert" className="fade-up font-sans text-sm font-semibold text-red-700">
            {f.failed}
          </p>
        )}
        <p className="font-sans text-xs text-body">{f.privacy}</p>
      </form>
    </div>
  );
}
