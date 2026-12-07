import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { assets } from '../lib/assets';
import { useContent, useLang, type Lang } from '../i18n';
import { getContactOptions } from '../lib/contact';
import { pages, type PageId } from '../lib/pages';
import { track } from '../lib/analytics';
import { site } from '../site.config';
import { BrandIcon } from './BrandIcon';
import { ScrollProgress } from './ScrollProgress';

const langs: [Lang, string, string][] = [
  ['id', 'ID', 'Bahasa Indonesia'],
  ['en', 'EN', 'English'],
];

// Soft colour that blooms behind a nav item on hover and on the current page.
const aura: Record<PageId, string> = {
  beranda: 'rgba(20,184,166,0.32)',
  layanan: 'rgba(14,165,233,0.30)',
  solusi: 'rgba(244,114,182,0.26)',
  paket: 'rgba(99,102,241,0.28)',
  'studi-kasus': 'rgba(245,158,11,0.28)',
  tentang: 'rgba(16,185,129,0.28)',
  kontak: 'rgba(139,92,246,0.28)',
};

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const c = useContent();
  const { lang, setLang } = useLang();
  const wa = getContactOptions(site, c.contact)[0];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header sticky top-0 z-40 border-b border-border bg-white/90 backdrop-blur ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" viewTransition aria-label="TAKTIS, ke beranda">
          <img src={assets.logoTitle} alt="TAKTIS" className="h-8 w-auto" />
        </Link>
        <button
          type="button"
          className="btn-micro rounded-g2-sm border border-border px-3 py-2 font-sans text-sm font-semibold text-deep-navy md:hidden"
          aria-expanded={open}
          aria-controls="menu-utama"
          onClick={() => setOpen((v) => !v)}
        >
          {c.ui.menu}
        </button>
        <div
          id="menu-utama"
          className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-3 border-b border-border bg-white p-4 md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0`}
        >
          <nav aria-label="Navigasi utama" className="glow-nav-wrap flex flex-col gap-1 rounded-g2-md md:flex-row md:items-center md:rounded-full">
            {pages.map((p, i) => (
              <NavLink
                key={p.id}
                to={p.path}
                end={p.path === '/'}
                viewTransition
                onClick={() => setOpen(false)}
                className="glow-item whitespace-nowrap font-sans text-sm font-medium text-navy"
              >
                <span className="glow-aura" aria-hidden="true" style={{ background: `radial-gradient(circle, ${aura[p.id]} 0%, transparent 72%)` }} />
                <span className="glow-label">{c.ui.nav[i]}</span>
              </NavLink>
            ))}
          </nav>
          <Link
            to="/kontak"
            viewTransition
            onClick={() => setOpen(false)}
            className="btn-micro btn-shine rounded-g2-sm bg-logo-teal px-4 py-3 text-center font-sans text-sm font-semibold text-white md:hidden"
          >
            {c.ui.menuCta}
          </Link>
        </div>
        <div role="group" aria-label={c.ui.switchLabel} data-active={lang} className="lang-switcher font-mono text-xs font-semibold">
          <span className="lang-thumb" aria-hidden="true" />
          {langs.map(([code, short, name]) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-label={name}
              aria-pressed={lang === code}
              onClick={() => setLang(code)}
              className={`lang-btn ${lang === code ? 'is-active' : ''}`}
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
          className="btn-micro btn-shine hidden rounded-g2-sm bg-logo-teal px-4 py-2 font-sans text-sm font-semibold text-white md:inline-flex md:items-center md:gap-2"
        >
          <BrandIcon id="whatsapp" className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
      <ScrollProgress />
    </header>
  );
}
