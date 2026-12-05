/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // 'defer', not 'async': the app must start after the inline hydration/hash scripts at the end of <body>,
  // otherwise client-side page changes fall back to full page loads.
  ssgOptions: { script: 'defer', formatting: 'none' },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test-setup.ts'],
    include: ['src/**/*.test.{ts,tsx}', 'functions/**/*.test.ts'],
  },
});
