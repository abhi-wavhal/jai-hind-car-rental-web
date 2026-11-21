/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5176,
    strictPort: true,
    watch: {
      ignored: ['**/qa/**', '**/.selenium-cache/**', '**/tests/**'],
    },
  },
  preview: {
    host: '127.0.0.1',
    port: 5177,
    strictPort: true,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './tests/setup.ts',
    css: true,
    exclude: ['**/node_modules/**', '**/dist/**', '**/qa/**'],
  },
});

