import { useEffect, useState } from 'react';
import { assets } from '../lib/assets';
import { useContent, useLang, type Lang } from '../i18n';
import { getContactOptions } from '../lib/contact';
import { track } from '../lib/analytics';
import { site } from '../site.config';

const hrefs = ['#layanan', '#paket', '#studi-kasus', '#tentang', '#faq', '#kontak'] as const;
const langs: [Lang, string, string][] = [
  ['id', 'ID', 'Bahasa Indonesia'],
  ['en', 'EN', 'English'],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const c = useContent();
  const { lang, setLang } = useLang();
  const wa = getContactOptions(site, c.contact)[0];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="#main" aria-label="TAKTIS, ke atas">
          <img src={assets.logoTitle} alt="TAKTIS" className="h-8 w-auto" />
        </a>
        <button
          type="button"
          className="rounded-g2-sm border border-border px-3 py-2 font-sans text-sm font-semibold text-deep-navy md:hidden"
          aria-expanded={open}
          aria-controls="menu-utama"
          onClick={() => setOpen((v) => !v)}
        >
          {c.ui.menu}
        </button>
        <nav
          id="menu-utama"
          aria-label="Navigasi utama"
          className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-1 border-b border-border bg-white p-4 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0`}
        >
          {hrefs.map((href, i) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="whitespace-nowrap py-2 font-sans text-sm font-medium text-navy hover:text-logo-teal">
              {c.ui.nav[i]}
            </a>
          ))}
        </nav>
        <div role="group" aria-label={c.ui.switchLabel} className="flex overflow-hidden rounded-g2-sm border border-border font-mono text-xs font-semibold">
          {langs.map(([code, short, name]) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-label={name}
              aria-pressed={lang === code}
              onClick={() => setLang(code)}
              className={`px-3 py-2 ${lang === code ? 'bg-deep-navy text-white' : 'bg-white text-deep-navy'}`}
            >
              {short}
            </button>
          ))}
        </div>
        <a
          href={wa.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('whatsapp_clicked', { where: 'header' })}
          className="hidden rounded-g2-sm bg-logo-teal px-4 py-2 font-sans text-sm font-semibold text-white md:inline-block"
        >
          WhatsApp
        </a>
      </div>
    </header>
  );
}
