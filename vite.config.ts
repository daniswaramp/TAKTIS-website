/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The ONNX Runtime wasm files are served from R2 (site.llmBaseUrl), never from this build. Left in, Vite emits
// a 26 MB copy that Cloudflare Pages refuses (25 MiB per file), so this plugin drops the runtime files from the bundle.
const dropOrtRuntime = {
  name: 'drop-ort-runtime',
  generateBundle(_: unknown, bundle: Record<string, unknown>) {
    for (const file of Object.keys(bundle)) {
      if (/ort-wasm[^/]*\.(wasm|mjs)$/.test(file)) delete bundle[file];
    }
  },
};

export default defineConfig({
  plugins: [react(), dropOrtRuntime],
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
