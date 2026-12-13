import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useContent, useLang, type Lang } from '../i18n';
import { pages, type PageId } from '../lib/pages';
import { useTheme } from '../lib/theme';
import type { NavItem } from '../puck/defaults';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon, TaktisWordmark } from './Icons';

const langs: [Lang, string, string][] = [
  ['id', 'ID', 'Bahasa Indonesia'],
  ['en', 'EN', 'English'],
];

const TOP_NAV_IDS: PageId[] = ['layanan', 'solusi', 'paket', 'studi-kasus', 'tentang'];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [customNav, setCustomNav] = useState<NavItem[] | null>(null);
  const c = useContent();
  const { lang, setLang } = useLang();
  const { toggleTheme } = useTheme();

  useEffect(() => {
    if (typeof fetch !== 'function') return;
    const ctrl = new AbortController();
    fetch(`/api/site?lang=${lang}`, { signal: ctrl.signal })
      .then((res) => (res && res.ok ? (res.json() as Promise<{ ok?: boolean; nav?: NavItem[] | null }>) : null))
      .then((json) => {
        if (json?.ok && Array.isArray(json.nav) && json.nav.length > 0) setCustomNav(json.nav);
        else setCustomNav(null);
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
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems: NavItem[] =
    customNav ??
    TOP_NAV_IDS.map((id) => {
      const idx = pages.findIndex((p) => p.id === id);
      return {
        id,
        label: c.ui.nav[idx],
        href: pages[idx].path,
      };
    });

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled ? 'glass-surface is-scrolled border-hairline' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" viewTransition aria-label="TAKTIS, ke beranda" className="flex min-h-[44px] items-center">
          <TaktisWordmark className="h-8 w-auto" />
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.href}
              viewTransition
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `min-h-[44px] inline-flex items-center px-1 text-sm transition-colors hover-text ${
                  isActive ? 'font-medium text-foreground' : 'text-muted'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label={c.ui.switchLabel}
            data-active={lang}
            className="hidden -space-x-px rounded-lg bg-surface shadow-ambient md:inline-flex"
          >
            {langs.map(([code, short, name], idx) => (
              <button
                key={code}
                type="button"
                aria-label={name}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className={`relative min-h-[36px] border border-hairline px-2.5 text-xs font-medium transition-colors focus-visible:z-10 ${
                  idx === 0 ? 'rounded-s-lg' : 'rounded-e-lg'
                } ${lang === code ? 'bg-accent text-accentForeground' : 'text-muted hover-text hover-surface'}`}
              >
                {short}
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-label={c.ui.themeLabel}
            onClick={(e) => toggleTheme(e.currentTarget)}
            className="btn-tactile relative inline-flex h-11 min-h-[44px] w-11 min-w-[44px] items-center justify-center rounded-lg border border-hairline bg-surface text-foreground shadow-ambient hover-surface"
          >
            <SunIcon className="h-[18px] w-[18px] rotate-0 scale-100 transition-all duration-200 dark:-rotate-90 dark:scale-0" />
            <MoonIcon className="absolute h-[18px] w-[18px] rotate-90 scale-0 transition-all duration-200 dark:rotate-0 dark:scale-100" />
          </button>

          <Link
            to="/kontak"
            viewTransition
            className="btn-tactile hidden min-h-[44px] items-center justify-center rounded-full bg-accent px-6 py-2 text-sm font-medium text-accentForeground shadow-ambient hover-accent md:inline-flex"
          >
            {c.ui.menuCta}
          </Link>

          <button
            type="button"
            aria-label={c.ui.menu}
            aria-expanded={open}
            aria-controls="mobile-menu-panel"
            onClick={() => setOpen((v) => !v)}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-foreground hover-surface md:hidden"
          >
            <MenuIcon className="h-6 w-6" />
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu-panel" className="fixed inset-0 z-50 md:hidden">
          <div className="fixed inset-0 bg-background/85 backdrop-blur-md" onClick={() => setOpen(false)} />
          <div className="panel-enter fixed inset-x-0 top-0 space-y-2 border-b border-hairline bg-surface p-6 shadow-elevated">
            <div className="flex items-center justify-between pb-4">
              <span className="text-lg font-semibold text-foreground">TAKTIS</span>
              <div className="flex items-center gap-2">
                {langs.map(([code, short, name]) => (
                  <button
                    key={code}
                    type="button"
                    aria-label={name}
                    aria-pressed={lang === code}
                    onClick={() => setLang(code)}
                    className={`min-h-[44px] rounded-lg border border-hairline px-3 text-xs font-medium ${
                      lang === code ? 'bg-accent text-accentForeground' : 'text-muted'
                    }`}
                  >
                    {short}
                  </button>
                ))}
                <button
                  type="button"
                  aria-label={c.ui.themeLabel}
                  onClick={(e) => toggleTheme(e.currentTarget)}
                  className="btn-tactile relative inline-flex h-11 min-h-[44px] w-11 min-w-[44px] items-center justify-center rounded-lg border border-hairline bg-surface text-foreground"
                >
                  <SunIcon className="h-[18px] w-[18px] rotate-0 scale-100 transition-all duration-200 dark:-rotate-90 dark:scale-0" />
                  <MoonIcon className="absolute h-[18px] w-[18px] rotate-90 scale-0 transition-all duration-200 dark:rotate-0 dark:scale-100" />
                </button>
                <button
                  type="button"
                  aria-label={c.ui.menuClose}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center text-muted hover-text"
                >
                  <CloseIcon className="h-6 w-6" />
                </button>
              </div>
            </div>
            <nav className="space-y-1" aria-label="Menu seluler">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.href}
                  viewTransition
                  onClick={() => setOpen(false)}
                  className="block flex min-h-[44px] w-full items-center px-2 text-left text-base text-muted hover-text"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="pt-4">
              <Link
                to="/kontak"
                viewTransition
                onClick={() => setOpen(false)}
                className="btn-tactile flex min-h-[44px] w-full items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-accentForeground"
              >
                {c.ui.menuCta}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
