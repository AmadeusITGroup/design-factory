import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    pool: 'vmThreads',
    isolate: true,
    browser: {
      screenshotFailures: false
    }
  }
});
