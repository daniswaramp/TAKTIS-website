import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useContent, useLang, type Lang } from '../i18n';
import { triggerCtaHandoff } from '../lib/ctaHandoff';
import { triggerRouteMorph } from '../lib/morph';
import { prefersReducedMotion } from '../lib/motion';
import { pages, type PageId } from '../lib/pages';
import { useTheme } from '../lib/theme';
import type { NavItem } from '../puck/defaults';
import { MenuToggleIcon, MoonIcon, SunIcon, TaktisWordmark } from './Icons';

const langs: [Lang, string, string][] = [
  ['id', 'ID', 'Bahasa Indonesia'],
  ['en', 'EN', 'English'],
];

const TOP_NAV_IDS: PageId[] = ['layanan', 'solusi', 'paket', 'studi-kasus', 'tentang'];

/** How long the mobile menu panel takes to leave; matches .panel-exit in styles/index.css. */
const MENU_EXIT_MS = 200;

export function Header() {
  const [open, setOpenState] = useState(false);
  const [closing, setClosing] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [customNav, setCustomNav] = useState<NavItem[] | null>(null);
  const c = useContent();
  const { lang, setLang } = useLang();
  const { toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };
  // Opens, or closes at once (used when a page is chosen, since the page change takes over).
  const setOpen = (next: boolean | ((v: boolean) => boolean)) => {
    clearCloseTimer();
    setClosing(false);
    setOpenState(next);
  };
  // Closes with the exit animation: the panel lifts away while the X morphs back into the menu lines.
  const closeMenu = () => {
    if (!open || closeTimerRef.current !== null) return;
    if (prefersReducedMotion()) {
      setOpen(false);
      return;
    }
    setClosing(true);
    closeTimerRef.current = setTimeout(() => {
      closeTimerRef.current = null;
      setClosing(false);
      setOpenState(false);
    }, MENU_EXIT_MS);
  };
  const menuShown = open && !closing;

  useEffect(() => () => clearCloseTimer(), []);
  const [ctaHidden, setCtaHidden] = useState(() => location.pathname === '/kontak');
  const headerCtaRef = useRef<HTMLAnchorElement | null>(null);
  const prevShowRef = useRef<boolean | null>(null);
  const prevPartnerRef = useRef<HTMLElement | null>(null);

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
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeMenu();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    prevShowRef.current = null;
    prevPartnerRef.current = null;
    if (location.pathname === '/kontak') {
      setCtaHidden(true);
      return;
    }

    let rafId = 0;
    let handoffRafId = 0;
    let handedOffEl: HTMLElement | null = null;
    const isHome = location.pathname === '/';
    const routeMountedAt = Date.now();

    const cancelPendingHandoffRaf = () => {
      if (handoffRafId) {
        window.cancelAnimationFrame(handoffRafId);
        handoffRafId = 0;
      }
    };

    const sync = () => {
      const bottomCta = document.querySelector<HTMLElement>('[data-bottom-cta], #home-bottom-cta-kontak');
      const bottomRect = bottomCta ? bottomCta.getBoundingClientRect() : null;
      const bottomVisible = Boolean(bottomRect && bottomRect.top < window.innerHeight - 24 && bottomRect.bottom > 68);

      let showHeaderCta = !bottomVisible;
      let heroCta: HTMLElement | null = null;
      let heroInView = false;
      if (isHome) {
        heroCta = document.getElementById('hero-cta-secondary');
        const heroOverlapped = heroCta ? heroCta.getBoundingClientRect().top <= 68 : true;
        heroInView = Boolean(heroCta) && !heroOverlapped;
        showHeaderCta = heroOverlapped && !bottomVisible;
        if (heroCta) {
          heroCta.classList.toggle('cta-handed-off', heroOverlapped);
          handedOffEl = heroOverlapped ? heroCta : null;
        }
      }

      // Any other consult CTA on screen (e.g. "Konsultasi modul ini") makes the header one a duplicate.
      const pageCta =
        Array.from(document.querySelectorAll<HTMLElement>('[data-page-cta]')).find((el) => {
          const r = el.getBoundingClientRect();
          return r.height > 0 && r.top < window.innerHeight - 24 && r.bottom > 68;
        }) ?? null;
      if (pageCta) showHeaderCta = false;

      // The page button that stands in for the header one while it is hidden.
      const partner: HTMLElement | null = bottomVisible ? bottomCta : pageCta ?? (heroInView ? heroCta : null);

      const prevShow = prevShowRef.current;
      prevShowRef.current = showHeaderCta;
      const prevPartner = prevPartnerRef.current;
      prevPartnerRef.current = partner;

      const inRouteMorph =
        (typeof document !== 'undefined' && document.documentElement.dataset.vt === 'morph') ||
        Date.now() - routeMountedAt < 650;
      if (inRouteMorph) {
        cancelPendingHandoffRaf();
      }

      // Shared element: one button travels between the header and the page button it hands off to.
      const headerCtaEl = headerCtaRef.current;
      if (!inRouteMorph && prevShow !== null && prevShow !== showHeaderCta && headerCtaEl) {
        cancelPendingHandoffRaf();
        if (!showHeaderCta && partner) {
          const headerRect = headerCtaEl.getBoundingClientRect();
          if (headerRect.width > 20 && headerRect.height > 0) triggerCtaHandoff(headerCtaEl, partner);
        } else if (showHeaderCta && prevPartner && prevPartner.isConnected) {
          const source = prevPartner;
          const sourceRect = source.getBoundingClientRect();
          // Read the header button's size before it starts expanding.
          handoffRafId = window.requestAnimationFrame(() => {
            handoffRafId = 0;
            const latestHeaderCta = headerCtaRef.current;
            if (!latestHeaderCta || !source.isConnected) return;
            if (getComputedStyle(latestHeaderCta).display === 'none') return;
            if (sourceRect.width > 0 && sourceRect.height > 0) triggerCtaHandoff(source, latestHeaderCta);
          });
        }
      }

      setCtaHidden(!showHeaderCta);
    };

    const onScroll = () => {
      if (rafId) return;
      let ran = false;
      rafId = window.requestAnimationFrame(() => {
        ran = true;
        rafId = 0;
        sync();
      });
      if (ran) rafId = 0;
    };

    sync();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      cancelPendingHandoffRaf();
      prevShowRef.current = null;
      prevPartnerRef.current = null;
      handedOffEl?.classList.remove('cta-handed-off');
      document.getElementById('hero-cta-secondary')?.classList.remove('cta-handed-off');
    };
  }, [location.pathname]);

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
      className={`site-header fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled ? 'glass-surface is-scrolled border-hairline' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-4">
        <Link to="/" viewTransition aria-label="TAKTIS, ke beranda" className="flex min-h-[44px] items-center md:justify-self-start">
          <TaktisWordmark className="h-8 w-auto" />
        </Link>

        <nav className="hidden items-center gap-7 md:flex md:justify-self-center" aria-label="Navigasi utama">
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

        <div className="flex items-center gap-2.5 md:justify-self-end">
          <button
            id="lang-toggle-btn"
            type="button"
            aria-label={lang === 'id' ? 'English' : 'Bahasa Indonesia'}
            onClick={(e) => setLang(lang === 'id' ? 'en' : 'id', e.currentTarget)}
            className="btn-tactile hidden h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-hairline bg-surface p-0 font-mono text-xs font-medium text-foreground shadow-ambient transition-colors hover-surface md:inline-flex"
          >
            {lang === 'en' ? 'EN' : 'ID'}
          </button>

          <button
            type="button"
            aria-label={c.ui.themeLabel}
            onClick={(e) => toggleTheme(e.currentTarget)}
            className="btn-tactile relative inline-flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-hairline bg-surface p-0 text-foreground shadow-ambient hover-surface"
          >
            <SunIcon className="h-[18px] w-[18px] rotate-0 scale-100 transition-transform duration-200 dark:-rotate-90 dark:scale-0" />
            <MoonIcon className="absolute h-[18px] w-[18px] rotate-90 scale-0 transition-transform duration-200 dark:rotate-0 dark:scale-100" />
          </button>

          <Link
            ref={headerCtaRef}
            id="header-cta-kontak"
            to="/kontak"
            data-morph-cta="konsultasi-cta"
            data-morph-title
            onClick={(e) => {
              e.preventDefault();
              void triggerRouteMorph({
                sourceEl: e.currentTarget,
                targetKey: 'konsultasi-cta',
                to: '/kontak',
                navigate,
              });
            }}
            className={`btn-tactile hidden min-h-[44px] items-center justify-center rounded-full bg-accent px-6 py-2 text-sm font-medium text-accentForeground shadow-ambient hover-accent md:inline-flex ${
              ctaHidden ? 'cta-docked-hidden' : 'md:min-w-[168px]'
            }`}
          >
            {c.ui.menuCta}
          </Link>

          <button
            type="button"
            aria-label={c.ui.menu}
            aria-expanded={menuShown}
            aria-controls="mobile-menu-panel"
            onClick={() => (menuShown ? closeMenu() : setOpen(true))}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-foreground hover-surface md:hidden"
          >
            <MenuToggleIcon open={menuShown} className="h-6 w-6" />
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu-panel"
          data-closing={closing ? 'true' : undefined}
          className={`fixed inset-0 z-50 md:hidden ${closing ? 'pointer-events-none' : ''}`}
        >
          <div
            className={`fixed inset-0 bg-background/85 backdrop-blur-md ${closing ? 'menu-backdrop-exit' : 'menu-backdrop-enter'}`}
            onClick={closeMenu}
          />
          <div
            className={`${closing ? 'panel-exit' : 'panel-enter'} fixed inset-x-0 top-0 space-y-2 border-b border-hairline bg-surface p-6 shadow-elevated`}
          >
            <div className="flex items-center justify-between pb-4">
              <span className="text-lg font-semibold text-foreground">TAKTIS</span>
              <div className="flex items-center gap-2">
                {langs.map(([code, short, name]) => (
                  <button
                    key={code}
                    type="button"
                    aria-label={name}
                    aria-pressed={lang === code}
                    onClick={(e) => setLang(code, e.currentTarget)}
                    className={`inline-flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-hairline p-0 font-mono text-xs font-medium ${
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
                  className="btn-tactile relative inline-flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-hairline bg-surface p-0 text-foreground"
                >
                  <SunIcon className="h-[18px] w-[18px] rotate-0 scale-100 transition-transform duration-200 dark:-rotate-90 dark:scale-0" />
                  <MoonIcon className="absolute h-[18px] w-[18px] rotate-90 scale-0 transition-transform duration-200 dark:rotate-0 dark:scale-100" />
                </button>
                <button
                  type="button"
                  aria-label={c.ui.menuClose}
                  onClick={closeMenu}
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center text-muted hover-text"
                >
                  <MenuToggleIcon open={!closing} enter className="h-6 w-6" />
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
                data-morph-cta="konsultasi-cta"
                data-morph-title
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(false);
                  void triggerRouteMorph({
                    sourceEl: e.currentTarget,
                    targetKey: 'konsultasi-cta',
                    to: '/kontak',
                    navigate,
                  });
                }}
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
