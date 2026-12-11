import type { Page } from '@playwright/test';
import { test as base } from '@design-factory/playwright-testing';
import { componentFixtures, type ComponentFixtures } from './components';

type TFixture = ComponentFixtures & {
  resetPage: () => Promise<void>;
};

async function waitForAppStability(page: Page) {
  await page.waitForFunction(() => (window as any).__e2eWhenStable?.().then(() => true) ?? false);
}

const test = base.extend<TFixture>({
  page: async ({ page, viewContext, legacy }, use) => {
    const originalGoto = page.goto.bind(page);

    // Patch page.goto to always include 'theme' and '?rtl' parameters in URL.
    // If the app is already loaded, in-app navigation is used instead of a full page reload to speed up tests.
    page.goto = async (url: string, options?: Parameters<typeof originalGoto>[1]) => {
      const baseUrl = legacy ? (url.startsWith('/') ? `/legacy${url}` : `legacy/${url}`) : url;
      const separator = baseUrl.includes('?') ? '&' : '?';
      const newUrl = `${baseUrl}${separator}theme=${viewContext.theme}${viewContext.rtl ? '&rtl=1' : ''}`;

      const canNavigate = await page
        .evaluate(() => typeof (window as any).__e2eNavigate === 'function')
        .catch(() => false);
      if (canNavigate) {
        const navigated = await page.evaluate((url) => (window as any).__e2eNavigate(url), newUrl);
        if (!navigated) {
          throw new Error(`In-app navigation failed: ${newUrl}`);
        }
        await waitForAppStability(page);
        return null;
      }

      const response = await originalGoto(newUrl, options);
      if (!response || !response.ok()) {
        throw new Error(`Navigation failed: ${newUrl} (${response?.status() ?? 'no response'})`);
      }
      await waitForAppStability(page);
      return response;
    };

    await use(page);

    page.goto = originalGoto;
  },
  resetPage: async ({ page }, use) => {
    await use(async () => {
      const response = await page.reload();
      if (!response || !response.ok()) {
        throw new Error(`Page reset failed (${response?.status() ?? 'no response'})`);
      }
      await waitForAppStability(page);
    });
  },
  ...componentFixtures
});

export { test };
