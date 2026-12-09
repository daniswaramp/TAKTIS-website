import { content, type ModuleCode } from '../../content';
import { contentEn } from '../../content.en';
import type { Lang } from '../../i18n';

export type StackModule = { code: ModuleCode; title: string; summary: string };

// Every module the assistant may name: the seven core modules and the sector extensions, in code order.
// Titles and summaries come from the content files, so the visitor only ever reads fixed copy.
export function stackCatalogue(lang: Lang): StackModule[] {
  const c = lang === 'en' ? contentEn : content;
  return [...c.modules, ...c.extensionModules].map(({ code, title, summary }) => ({ code, title, summary }));
}

export const allModuleCodes: ModuleCode[] = [...content.modules, ...content.extensionModules].map((m) => m.code);
