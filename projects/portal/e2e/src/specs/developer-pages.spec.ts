import { expect } from '@playwright/test';
import { globSync } from 'glob';
import { join } from 'node:path';
import { test } from '../test';

const developerPagesRoot = join(import.meta.dirname, '../../../portal-app/pages/components');
const developerRoutes = globSync('**/developer.md', { cwd: developerPagesRoot, posix: true })
  .map((file) => `/components/${file.replace(/\.md$/, '')}`)
  .sort();
if (developerRoutes.length === 0) {
  throw new Error('No component developer pages were found');
}

for (const route of developerRoutes) {
  // One test per theme: analyzing both themes of a large page in a single test can exceed the test timeout.
  for (const theme of ['light', 'dark'] as const) {
    test(`${route} has no axe violations (${theme})`, async ({ page, setView, axe }) => {
      const response = await page.goto(route);
      expect(response?.ok(), `Navigation failed: ${route} (${response?.status() ?? 'no response'})`).toBe(true);
      // Wait for the rendered page instead of 'networkidle', which can fire early or never on large pages.
      // Demo iframes get their src after hydration, so wait for them to load and hydrate too.
      await expect(page.locator('[ngh]'), 'Hydration did not finish').toHaveCount(0);
      for (const iframe of await page.locator('.df-portal-page-content-outlet + * iframe').all()) {
        const frame = iframe.contentFrame();
        await expect(frame.locator('body > *'), 'Demo iframe did not load').not.toHaveCount(0);
        await expect(frame.locator('[ngh]'), 'Demo iframe hydration did not finish').toHaveCount(0);
      }

      await setView({ theme });
      // Page header and native select background images prevent axe from determining contrast.
      await axe({ ignoreIncomplete: ['color-contrast'] });
    });
  }
}
