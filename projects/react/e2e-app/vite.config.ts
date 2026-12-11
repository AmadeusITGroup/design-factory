import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  plugins: [reactRouter()],
  css: {
    preprocessorOptions: {
      scss: { loadPaths: [fileURLToPath(new URL('../../../node_modules', import.meta.url))] }
    }
  }
});
