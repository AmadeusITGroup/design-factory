import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    minify: false,
    emptyOutDir: true,
    lib: {
      entry: resolve(import.meta.dirname, 'src/public-api.ts'),
      fileName: 'index',
      formats: ['es']
    },
    rolldownOptions: {
      external: ['@playwright/test']
    }
  }
});
