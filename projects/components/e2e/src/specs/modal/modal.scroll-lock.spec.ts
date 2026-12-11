import { expect } from '@playwright/test';
import { test } from '../../test';

test.beforeEach(async ({ page, setView }) => {
  await setView({ media: 'xs', height: 200 });
  await page.goto('/modal/scroll-lock');
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollHeight > innerHeight)).toBe(true);
});

test('locks page scrolling with the mouse wheel', async ({ page, ModalPO }) => {
  await page.getByRole('button', { name: 'Open modal' }).click();

  const modal = ModalPO.get();
  await modal.waitUntilOpen();
  const initialScrollY = await page.evaluate(() => scrollY);

  await page.mouse.move(1, 1);
  await page.mouse.wheel(0, 500);
  await page.waitForTimeout(100);
  expect(await page.evaluate(() => scrollY)).toBe(initialScrollY);

  await modal.closeButton.click();
  await expect(modal.locatorRoot).toBeHidden();
  await page.mouse.move(1, 1);
  await page.mouse.wheel(0, 500);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(initialScrollY);
});

test('locks page scrolling with the keyboard', async ({ page, ModalPO }) => {
  await page.getByRole('button', { name: 'Open modal' }).click();

  const modal = ModalPO.get();
  await modal.waitUntilOpen();
  const initialScrollY = await page.evaluate(() => scrollY);

  await page.keyboard.press('PageDown');
  await page.waitForTimeout(100);
  expect(await page.evaluate(() => scrollY)).toBe(initialScrollY);

  await page.keyboard.press('Escape');
  await expect(modal.locatorRoot).toBeHidden();
  await page.keyboard.press('PageDown');
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(initialScrollY);
});
