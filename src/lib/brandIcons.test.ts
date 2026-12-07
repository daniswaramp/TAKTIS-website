import { describe, expect, it } from 'vitest';
import { brandIcons, toolIds } from './brandIcons';

describe('brandIcons', () => {
  it('covers every tool the owner named', () => {
    ['n8n', 'zapier', 'whatsapp', 'facebook', 'tiktok', 'supabase', 'neon', 'vercel', 'netlify'].forEach((id) =>
      expect(toolIds).toContain(id),
    );
  });

  it('gives every listed tool a name and an SVG path', () => {
    toolIds.forEach((id) => {
      expect(brandIcons[id].name.length).toBeGreaterThan(0);
      expect(brandIcons[id].path).toMatch(/^[Mm]/);
    });
  });

  it('lists each tool once', () => {
    expect(new Set(toolIds).size).toBe(toolIds.length);
  });
});
