import { BasePO } from '@design-factory/page-objects';
import { expect, test, type Page } from '@playwright/test';

class TestPO extends BasePO {
  readonly #selector = '.component';

  override getComponentSelector(): string {
    return this.#selector;
  }

  get page(): Page {
    return this._page;
  }
}

class ContainerPO extends BasePO {
  get page(): Page {
    return this._page;
  }
}

test('selects and caches an indexed component root', async ({ page }) => {
  await page.setContent('<div class="component">First</div><div class="component">Second</div>');

  const pageObject = new TestPO(page, 1);
  const locatorRoot = pageObject.locatorRoot;

  expect(pageObject.page).toBe(page);
  expect(pageObject.locatorRoot).toBe(locatorRoot);
  await expect(locatorRoot).toHaveText('Second');
});

test('uses a locator container directly when the component selector is empty', async ({ page }) => {
  await page.setContent('<main>Content</main>');

  const container = page.locator('main');
  const pageObject = new ContainerPO(container, 1);

  expect(pageObject.page).toBe(page);
  expect(pageObject.locatorRoot).toBe(container);
  await expect(pageObject.locatorRoot).toHaveText('Content');
});

test('uses the document element when a page has no component selector', async ({ page }) => {
  await page.setContent('<main>Content</main>');

  const pageObject = new ContainerPO(page, 1);

  await expect(pageObject.locatorRoot).toHaveJSProperty('tagName', 'HTML');
});

test('waits for the component root to be visible', async ({ page }) => {
  await page.setContent('<main></main>');

  const pageObject = new TestPO(page.locator('main'));
  let loaded = false;
  const waitLoaded = pageObject.waitLoaded().then(() => {
    loaded = true;
  });

  await Promise.resolve();
  expect(loaded).toBe(false);

  await page.locator('main').evaluate((container) => {
    container.innerHTML = '<div class="component">Loaded</div>';
  });

  await waitLoaded;
  expect(loaded).toBe(true);
});
