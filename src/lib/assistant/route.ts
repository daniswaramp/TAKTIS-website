import { content, type Content, type ModuleCode } from '../../content';
import { contentEn } from '../../content.en';
import type { Lang } from '../../i18n';
import { pages } from '../pages';
import { checkScope, hasTerm, matchModules, type ScopeReason } from './guard';
import { pageKeywords } from './keywords';

// Turns a visitor message into what the widget shows. Every label and sentence comes from the content files;
// the only free choice is which catalogue codes, pages and sectors match the words in the message.
export type Link = { to: string; label: string };
export type Answer = { refused: ScopeReason | null; links: Link[]; plans: boolean; codes: ModuleCode[] };

const MAX_LINKS = 3;

function contentFor(lang: Lang): Content {
  return lang === 'en' ? contentEn : content;
}

function scopeTerms(c: Content): string[] {
  return [...Object.values(pageKeywords).flat(), ...c.sectors.map((s) => s.name.toLowerCase())];
}

export function answerFor(input: string, lang: Lang): Answer {
  const c = contentFor(lang);
  const scope = checkScope(input, scopeTerms(c));
  if (!scope.ok) return { refused: scope.reason, links: [], plans: false, codes: [] };

  const lower = input.toLowerCase();
  const links: Link[] = [];
  for (const [id, terms] of Object.entries(pageKeywords)) {
    if (!terms.some((t) => hasTerm(lower, t))) continue;
    const idx = pages.findIndex((p) => p.id === id);
    if (idx >= 0) links.push({ to: pages[idx].path, label: c.ui.nav[idx] });
  }
  for (const s of c.sectors) {
    if (hasTerm(lower, s.name.toLowerCase())) links.push({ to: `/solusi/${s.id}`, label: s.name });
  }
  return {
    refused: null,
    links: links.slice(0, MAX_LINKS),
    plans: links.some((l) => l.to === '/paket'),
    codes: matchModules(input),
  };
}
