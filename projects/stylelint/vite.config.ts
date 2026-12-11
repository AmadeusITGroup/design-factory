import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    minify: false,
    emptyOutDir: true,
    lib: {
      entry: resolve(import.meta.dirname, 'src/index.ts'),
      fileName: 'index',
      formats: ['es']
    },
    rolldownOptions: {
      // File-backed extensions are loaded at lint time, so Node built-ins must remain external.
      external: ['stylelint', /^node:/]
    }
  }
});
