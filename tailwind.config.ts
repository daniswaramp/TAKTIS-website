import type { Config } from 'tailwindcss';
import { tokens, kebab } from './src/styles/tokens';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: Object.fromEntries(Object.entries(tokens.colors).map(([k, v]) => [kebab(k), v])),
      borderRadius: Object.fromEntries(Object.entries(tokens.radius).map(([k, v]) => [`g2-${k}`, `${v}px`])),
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
} satisfies Config;
