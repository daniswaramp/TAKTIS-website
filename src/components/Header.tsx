import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { assets } from '../lib/assets';
import { useContent, useLang, type Lang } from '../i18n';
import { getContactOptions } from '../lib/contact';
import { pages, type PageId } from '../lib/pages';
import { track } from '../lib/analytics';
import type { NavItem } from '../puck/defaults';
import { site } from '../site.config';
import { BrandIcon } from './BrandIcon';

const langs: [Lang, string, string][] = [
  ['id', 'ID', 'Bahasa Indonesia'],
  ['en', 'EN', 'English'],
];

// Soft colour that blooms behind a nav item on hover and on the current page.
const aura: Record<PageId, string> = {
  beranda: 'rgba(20,184,166,0.32)',
  layanan: 'rgba(14,165,233,0.30)',
  paket: 'rgba(99,102,241,0.28)',
  'studi-kasus': 'rgba(245,158,11,0.28)',
  tentang: 'rgba(16,185,129,0.28)',
  kontak: 'rgba(139,92,246,0.28)',
};

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [customNav, setCustomNav] = useState<NavItem[] | null>(null);
  const c = useContent();
  const { lang, setLang } = useLang();
  const wa = getContactOptions(site, c.contact)[0];

  useEffect(() => {
    if (typeof fetch !== 'function') return;
    const ctrl = new AbortController();
    fetch(`/api/site?lang=${lang}`, { signal: ctrl.signal })
      .then((res) => (res && res.ok ? (res.json() as Promise<{ ok?: boolean; nav?: NavItem[] | null }>) : null))
      .then((json) => {
        if (json?.ok && Array.isArray(json.nav) && json.nav.length > 0) {
          setCustomNav(json.nav);
        } else {
          setCustomNav(null);
        }
      })
      .catch(() => setCustomNav(null));
    return () => ctrl.abort();
  }, [lang]);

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

  const navItems: NavItem[] =
    customNav ??
    pages.map((p, i) => ({
      id: p.id,
      label: c.ui.nav[i],
      href: p.path,
    }));

  return (
    <header className={`site-header sticky top-0 z-40 border-b border-border bg-white/90 backdrop-blur ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" aria-label="TAKTIS, ke beranda">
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
            {navItems.map((item) => {
              const auraColor = aura[item.id as PageId] ?? 'rgba(20,184,166,0.28)';
              const hasChildren = Array.isArray(item.children) && item.children.length > 0;
              return (
                <div key={item.id} className="group/nav relative">
                  <NavLink
                    to={item.href}
                    end={item.href === '/'}
                    onClick={() => setOpen(false)}
                    className="glow-item whitespace-nowrap font-sans text-sm font-medium text-navy"
                  >
                    <span className="glow-aura" aria-hidden="true" style={{ background: `radial-gradient(circle, ${auraColor} 0%, transparent 72%)` }} />
                    <span className="glow-label inline-flex items-center gap-1">
                      {item.label}
                      {hasChildren && <span aria-hidden="true" className="text-[10px] opacity-60">▾</span>}
                    </span>
                  </NavLink>
                  {hasChildren && (
                    <div className="ml-4 mt-1 flex flex-col gap-1 md:invisible md:absolute md:left-0 md:top-full md:z-50 md:ml-0 md:mt-1.5 md:min-w-[180px] md:rounded-g2-md md:border md:border-white/95 md:bg-white/90 md:p-1.5 md:opacity-0 md:shadow-lg md:backdrop-blur-xl md:transition md:group-focus-within/nav:visible md:group-focus-within/nav:opacity-100 md:group-hover/nav:visible md:group-hover/nav:opacity-100">
                      {item.children!.map((sub) => (
                        <Link
                          key={sub.id}
                          to={sub.href}
                          onClick={() => setOpen(false)}
                          className="rounded-g2-sm px-3 py-2 font-sans text-xs font-medium text-deep-navy hover:bg-teal-50/70 hover:text-logo-teal"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
          <Link
            to="/kontak"
            onClick={() => setOpen(false)}
            className="btn-micro rounded-g2-sm bg-logo-teal px-4 py-3 text-center font-sans text-sm font-semibold text-white md:hidden"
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
          className="btn-micro hidden rounded-g2-sm bg-logo-teal px-4 py-2 font-sans text-sm font-semibold text-white md:inline-flex md:items-center md:gap-2"
        >
          <BrandIcon id="whatsapp" className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </header>
  );
}
