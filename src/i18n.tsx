import {
  createContext,
  startTransition,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { content, type Content } from './content';
import { contentEn } from './content.en';
import { getWaveOrigin } from './lib/wave';
import { prefersLightMotion } from './lib/morph';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const prefersReduced = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export type Lang = 'id' | 'en';
const KEY = 'taktis-lang';
const byLang: Record<Lang, Content> = { id: content, en: contentEn };

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang, triggerEl?: HTMLElement | null) => void }>({
  lang: 'id',
  setLang: () => {},
});
const OverrideCtx = createContext<Partial<Content> | null>(null);

export function ContentOverrideProvider({ value, children }: { value: Partial<Content>; children: ReactNode }) {
  return <OverrideCtx.Provider value={value}>{children}</OverrideCtx.Provider>;
}

/** The block just under the header that the reader is looking at, with its place on screen. */
function readingAnchor(): { el: Element; top: number } | null {
  if (typeof document === 'undefined' || typeof document.elementFromPoint !== 'function') return null;
  if (window.scrollY < 1) return null;
  const header = document.querySelector('header');
  const y = Math.min(window.innerHeight - 1, (header?.getBoundingClientRect().bottom ?? 64) + 24);
  let el = document.elementFromPoint(window.innerWidth / 2, y);
  // Climb out of inline text so the anchor is a block whose top we can track.
  while (el && el.parentElement && el.getBoundingClientRect().height < 8) el = el.parentElement;
  if (!el || el === document.body || el === document.documentElement || header?.contains(el)) return null;
  return { el, top: el.getBoundingClientRect().top };
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('id');
  // Set by a user's switch, so the soft fade runs only then and not for a saved choice on load.
  const swapRef = useRef(false);
  // What the reader is looking at when they switch, so it stays at the same spot on screen
  // even though the new words make blocks above it taller or shorter.
  const anchorRef = useRef<{ el: Element; top: number } | null>(null);

  // Pre-rendered HTML is Indonesian; a saved choice is applied after hydration.
  useEffect(() => {
    if (localStorage.getItem(KEY) === 'en') setLangState('en');
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // The switch swaps text in place: same page, same layout, same scroll position, nothing
  // re-mounted. A full-page view transition used to freeze the page while it snapshotted and
  // re-rendered everything; now the new words just settle in with a short fade.
  useIsoLayoutEffect(() => {
    const anchor = anchorRef.current;
    anchorRef.current = null;
    if (anchor && anchor.el.isConnected) {
      const shift = anchor.el.getBoundingClientRect().top - anchor.top;
      if (Math.abs(shift) >= 1) window.scrollBy({ top: shift, left: 0, behavior: 'instant' as ScrollBehavior });
    }
    document.documentElement.style.removeProperty('overflow-anchor');
    if (!swapRef.current) return;
    swapRef.current = false;
    const root = document.documentElement;
    delete root.dataset.langSwap;
    void root.offsetWidth; // restart the fade if the user switches again quickly
    root.dataset.langSwap = '';
    const id = setTimeout(() => {
      delete root.dataset.langSwap;
    }, 260);
    return () => clearTimeout(id);
  }, [lang]);

  const setLang = useCallback(
    (l: Lang, triggerEl?: HTMLElement | null) => {
      if (l === lang) return;
      try {
        localStorage.setItem(KEY, l);
      } catch {
        /* ignore storage access errors */
      }
      document.documentElement.lang = l;
      const soft = !prefersReduced() && !prefersLightMotion();
      if (triggerEl && soft) {
        const { x, y } = getWaveOrigin(triggerEl);
        (window as Window & { __triggerTopoRipple?: (rx: number, ry: number) => void }).__triggerTopoRipple?.(x, y);
      }
      swapRef.current = soft;
      anchorRef.current = readingAnchor();
      if (anchorRef.current) document.documentElement.style.setProperty('overflow-anchor', 'none');
      // A transition render keeps the page responsive on slow phones: React can yield between
      // components instead of blocking the main thread for the whole page at once.
      startTransition(() => setLangState(l));
    },
    [lang],
  );
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
export const useContent = (): Content => {
  const base = byLang[useContext(Ctx).lang];
  const ov = useContext(OverrideCtx);
  if (!ov) return base;
  return {
    ...base,
    ...ov,
    hero: ov.hero ? { ...base.hero, ...ov.hero } : base.hero,
    problem: ov.problem ? { ...base.problem, ...ov.problem } : base.problem,
    howItWorks: ov.howItWorks ? { ...base.howItWorks, ...ov.howItWorks } : base.howItWorks,
    about: ov.about ? { ...base.about, ...ov.about } : base.about,
    cta: ov.cta ? { ...base.cta, ...ov.cta } : base.cta,
    contact: ov.contact ? { ...base.contact, ...ov.contact } : base.contact,
    caseStudy: ov.caseStudy ? { ...base.caseStudy, ...ov.caseStudy } : base.caseStudy,
    sections: ov.sections
      ? {
          services: ov.sections.services ? { ...base.sections.services, ...ov.sections.services } : base.sections.services,
          sectors: ov.sections.sectors ? { ...base.sections.sectors, ...ov.sections.sectors } : base.sections.sectors,
          plans: ov.sections.plans ? { ...base.sections.plans, ...ov.sections.plans } : base.sections.plans,
          faq: ov.sections.faq ? { ...base.sections.faq, ...ov.sections.faq } : base.sections.faq,
        }
      : base.sections,
  };
};
