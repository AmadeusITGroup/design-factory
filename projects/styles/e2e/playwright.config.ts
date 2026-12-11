import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './specs',
  workers: 1,
  forbidOnly: !!process.env['CI'],
  updateSnapshots: 'none',
  snapshotPathTemplate: '{testDir}/_snapshots/{arg}{ext}',
  expect: {
    toHaveScreenshot: {
      threshold: 0,
      maxDiffPixels: 0
    }
  },
  projects: [{ name: 'bundle' }, { name: 'split' }],
  use: {
    baseURL: 'http://127.0.0.1:4303',
    viewport: { width: 960, height: 640 },
    deviceScaleFactor: 1,
    launchOptions: {
      args: ['--disable-lcd-text', '--disable-font-subpixel-positioning']
    }
  },
  webServer: {
    command: 'npm run dev',
    url: 'http://127.0.0.1:4303',
    timeout: 120_000
  }
});
