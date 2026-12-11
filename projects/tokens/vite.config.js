import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    minify: false,
    lib: {
      entry: resolve(import.meta.dirname, 'style-dictionary/config.ts'),
      fileName: 'config',
      formats: ['es']
    },
    rolldownOptions: {
      external: ['style-dictionary', 'style-dictionary/enums', 'style-dictionary/utils', 'os']
    }
  }
});
