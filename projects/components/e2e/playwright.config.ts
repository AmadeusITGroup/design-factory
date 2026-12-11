import path from 'node:path';
import { defineConfig } from '@playwright/test';

const CI = process.env['CI'];

export type ComponentTestOptions = {
  legacy?: boolean;
};

export default defineConfig<ComponentTestOptions>({
  timeout: CI ? 30_000 : 20_000,
  reporter: 'list',
  forbidOnly: !!CI,
  workers: CI ? 2 : undefined,
  maxFailures: CI ? 5 : undefined,
  fullyParallel: true,
  expect: {
    timeout: CI ? 10_000 : 5_000,
    toHaveScreenshot: {
      threshold: 0.02
    },
    toMatchAriaSnapshot: {
      pathTemplate: `{testDir}/_a11y/{projectName}/{testFileDir}/{arg}{ext}`
    }
  },
  testDir: path.join(__dirname, 'src', 'specs'),
  snapshotPathTemplate: `{testDir}/${CI ? '_snapshots' : '_local'}/{projectName}/{testFileDir}/{arg}{ext}`,
  updateSnapshots: CI ? 'changed' : 'missing',
  projects: [
    {
      name: 'legacy',
      grepInvert: /@non-legacy|@react/,
      use: {
        legacy: true
      }
    },
    {
      name: 'angular',
      grepInvert: /@legacy|@react/,
      use: {
        legacy: false
      }
    }
  ],
  use: {
    baseURL: `http://localhost:${process.env['PORT'] || '4201'}`,
    trace: 'on-first-retry',
    deviceScaleFactor: 1,
    launchOptions: {
      args: [
        '--disable-lcd-text',
        '--disable-font-subpixel-positioning',
        '--always-use-complex-text',
        '--enable-font-antialiasing'
      ]
    }
  }
});
