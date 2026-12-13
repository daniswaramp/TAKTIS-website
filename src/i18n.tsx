import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { content, type Content } from './content';
import { contentEn } from './content.en';

export type Lang = 'id' | 'en';
const KEY = 'taktis-lang';
const byLang: Record<Lang, Content> = { id: content, en: contentEn };

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'id', setLang: () => {} });
const OverrideCtx = createContext<Partial<Content> | null>(null);

export function ContentOverrideProvider({ value, children }: { value: Partial<Content>; children: ReactNode }) {
  return <OverrideCtx.Provider value={value}>{children}</OverrideCtx.Provider>;
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('id');

  // Pre-rendered HTML is Indonesian; a saved choice is applied after hydration.
  useEffect(() => {
    if (localStorage.getItem(KEY) === 'en') setLangState('en');
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    localStorage.setItem(KEY, l);
    setLangState(l);
  };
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
