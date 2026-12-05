export const tokens = {
  colors: {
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
  },
  radius: { lg: 24, md: 18, sm: 12 },
} as const;

export const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
