import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { content, type Content } from './content';
import { contentEn } from './content.en';

export type Lang = 'id' | 'en';
const KEY = 'taktis-lang';
const byLang: Record<Lang, Content> = { id: content, en: contentEn };

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'id', setLang: () => {} });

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
export const useContent = (): Content => byLang[useContext(Ctx).lang];
