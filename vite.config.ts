import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import pkg from './package.json';

// GitHub Pages build. Service-worker/PWA caching is temporarily disabled while
// diagnosing the blank-screen issue on mobile browsers.
export default defineConfig({
  root: '.',
  base: './',
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
  test: { include: ['src/**/*.test.ts'] },
  plugins: [react()],
});
