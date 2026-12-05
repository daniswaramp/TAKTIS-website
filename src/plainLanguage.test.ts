import { describe, expect, it } from 'vitest';
import { content } from './content';
import { contentEn } from './content.en';

const jargon = /agentik|agentic|\bquery\b|lintas modul|cross-module/i;

describe.each([
  ['Indonesian', content],
  ['English', contentEn],
])('%s copy', (_name, c) => {
  it('avoids unexplained jargon outside module names', () => {
    const { modules: _modules, ...copy } = c;
    expect(JSON.stringify(copy).match(jargon)).toBeNull();
  });

  it('does not point to Google pages that are not on the site', () => {
    expect(c.ui.consent.text).not.toMatch(/google/i);
    expect(c.contact.privacyNote).not.toMatch(/google/i);
  });

  it('offers the free first consultation in the hero and the contact section', () => {
    expect(c.hero.note).toMatch(/gratis|free/i);
    expect(c.contact.lede).toMatch(/gratis|free/i);
  });

  it('explains the process in three steps', () => {
    expect(c.howItWorks.steps).toHaveLength(3);
    c.howItWorks.steps.forEach((s) => {
      expect(s.title).toBeTruthy();
      expect(s.text).toBeTruthy();
    });
  });
});
