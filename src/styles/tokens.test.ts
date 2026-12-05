import { describe, expect, it } from 'vitest';
import { tokens } from './tokens';
import tailwind from '../../tailwind.config';

describe('brand tokens', () => {
  it('matches the brand kit hex values', () => {
    expect(tokens.colors).toEqual({
      deepNavy: '#0C2C49',
      navy: '#133C61',
      logoTeal: '#1C737F',
      accentTeal: '#0D9488',
      brightTeal: '#14B8A6',
      canvas: '#F8FAFC',
      white: '#FFFFFF',
      slateTint: '#F1F5F9',
      border: '#CBD5E1',
      body: '#475569',
    });
  });

  it('uses the G2 radii 24/18/12', () => {
    expect(tokens.radius).toEqual({ lg: 24, md: 18, sm: 12 });
  });

  it('feeds the same values into the Tailwind theme', () => {
    const colors = tailwind.theme?.extend?.colors as Record<string, string>;
    expect(colors['deep-navy']).toBe('#0C2C49');
    expect(colors['accent-teal']).toBe('#0D9488');
    expect(colors.canvas).toBe('#F8FAFC');
    const radius = tailwind.theme?.extend?.borderRadius as Record<string, string>;
    expect(radius['g2-lg']).toBe('24px');
    expect(radius['g2-sm']).toBe('12px');
  });
});
