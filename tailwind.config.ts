import type { Config } from 'tailwindcss';
import { tokens, kebab } from './src/styles/tokens';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ...Object.fromEntries(Object.entries(tokens.colors).map(([k, v]) => [kebab(k), v])),
        background: 'var(--bg)',
        surface: 'var(--surface)',
        surfaceRaised: 'var(--surface-raised)',
        surfaceTint: 'var(--surface-tint)',
        foreground: 'var(--fg-strong)',
        bodyText: 'var(--fg-body)',
        muted: 'var(--fg-muted)',
        subtleText: 'var(--fg-subtle)',
        accent: 'var(--accent)',
        accentHover: 'var(--accent-hover)',
        accentBright: 'var(--accent-bright)',
        accentForeground: 'var(--accent-fg)',
        hairline: 'var(--border)',
      },
      borderRadius: Object.fromEntries(Object.entries(tokens.radius).map(([k, v]) => [`g2-${k}`, `${v}px`])),
      fontFamily: {
        display: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        ambient: 'var(--shadow-ambient)',
        elevated: 'var(--shadow-elevated)',
      },
    },
  },
} satisfies Config;
