import { defineConfig } from '@playwright/test';

const CI = process.env['CI'];
const KASSETTE_PORT = 4201;

export default defineConfig({
  reporter: 'list',
  forbidOnly: !!CI,
  workers: CI ? 2 : undefined,
  maxFailures: CI ? 5 : undefined,
  retries: 1,
  expect: {
    timeout: CI ? 10_000 : 5_000,
    toHaveScreenshot: {
      threshold: 0.02
    },
    toMatchAriaSnapshot: {
      pathTemplate: `{testDir}/_a11y/{projectName}/{testFileDir}/{arg}{ext}`
    }
  },
  testDir: './src/specs',
  snapshotPathTemplate: `{testDir}/${CI ? '_snapshots' : '_local'}/{projectName}/{testFileDir}/{arg}{ext}`,
  updateSnapshots: CI ? 'changed' : 'missing',
  projects: [{ name: 'portal' }],
  use: {
    baseURL: `http://localhost:${process.env['PORT'] || '4200'}`,
    trace: 'on-first-retry',
    deviceScaleFactor: 1,
    proxy: {
      server: `http://127.0.0.1:${KASSETTE_PORT}`,
      bypass: 'localhost'
    },
    ignoreHTTPSErrors: true,
    launchOptions: {
      args: [
        '--ignore-certificate-errors',
        '--disable-lcd-text',
        '--disable-font-subpixel-positioning',
        '--always-use-complex-text',
        '--enable-font-antialiasing'
      ]
    }
  },
  webServer: {
    command: 'kassette -c kassette.config.cjs',
    port: KASSETTE_PORT,
    reuseExistingServer: !CI
  }
});
