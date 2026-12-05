import { useEffect, useState } from 'react';
import { assets } from '../lib/assets';
import { getContactOptions } from '../lib/contact';
import { track } from '../lib/analytics';
import { site } from '../site.config';

const links = [
  ['#layanan', 'Layanan'],
  ['#paket', 'Paket'],
  ['#studi-kasus', 'Studi Kasus'],
  ['#tentang', 'Tentang'],
  ['#faq', 'FAQ'],
  ['#kontak', 'Kontak'],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const wa = getContactOptions(site)[0];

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
          Menu
        </button>
        <nav
          id="menu-utama"
          aria-label="Navigasi utama"
          className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-1 border-b border-border bg-white p-4 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="py-2 font-sans text-sm font-medium text-navy hover:text-accent-teal">
              {label}
            </a>
          ))}
        </nav>
        <a
          href={wa.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('whatsapp_clicked', { where: 'header' })}
          className="hidden rounded-g2-sm bg-accent-teal px-4 py-2 font-sans text-sm font-semibold text-white md:inline-block"
        >
          WhatsApp
        </a>
      </div>
    </header>
  );
}
