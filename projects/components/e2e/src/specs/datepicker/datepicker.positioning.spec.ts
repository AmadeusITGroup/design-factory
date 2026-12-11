import { expect } from '@playwright/test';
import { test } from '../../test';

test.describe('datepicker positioning @legacy', () => {
  test.beforeEach(async ({ page, setView }) => {
    await setView({ media: 'xs', height: 340 });
    await page.clock.setFixedTime('2024-01-01T12:00:00Z');
  });

  test('default placement', async ({ page, snapshot }) => {
    await page.goto('/datepicker/positioning');
    await page.getByRole('textbox', { name: 'Date to pick' }).click();
    await expect(page.locator('ngb-datepicker')).toBeVisible();
    await page.mouse.move(0, 0);
    await snapshot.expect({ fullViewport: true });
  });

  test('explicit placements', async ({ page, snapshot, setView }) => {
    await setView({ rtl: false, height: 340 });
    for (const placement of ['bottom-start', 'bottom-end', 'top-start', 'top-end']) {
      const anchor = placement.startsWith('top') ? 'bottom' : 'top';
      await page.goto(`/datepicker/positioning?placement=${placement}&anchor=${anchor}`);
      await page.getByRole('textbox', { name: 'Date to pick' }).click();
      await expect(page.locator('ngb-datepicker')).toBeVisible();
      await page.mouse.move(0, 0);
      await snapshot.expect({ fullViewport: true, suffix: placement });
      await page.keyboard.press('Escape');
      await expect(page.locator('ngb-datepicker')).toBeHidden();
    }

    await setView({ rtl: true, height: 340 });
    await page.goto('/datepicker/positioning?placement=bottom-start');
    await page.getByRole('textbox', { name: 'Date to pick' }).click();
    await expect(page.locator('ngb-datepicker')).toBeVisible();
    await page.mouse.move(0, 0);
    await snapshot.expect({ fullViewport: true, suffix: 'bottom-start' });
  });

  test('flips above when there is no room below', async ({ page, snapshot }) => {
    await page.goto('/datepicker/positioning?anchor=bottom');
    await page.getByRole('textbox', { name: 'Date to pick' }).click();
    await expect(page.locator('ngb-datepicker')).toBeVisible();
    await page.mouse.move(0, 0);
    await snapshot.expect({ fullViewport: true, suffix: 'flipped' });
  });

  test('body container', async ({ page, snapshot }) => {
    await page.goto('/datepicker/positioning?container=body');
    await page.getByRole('textbox', { name: 'Date to pick' }).click();
    const popup = page.locator('body > ngb-datepicker');
    await expect(popup).toBeVisible();
    await page.mouse.move(0, 0);
    await snapshot.expect({ fullViewport: true, suffix: 'body' });
  });

  test('placement shortcuts', async ({ page, snapshot, setView }) => {
    for (const placement of ['auto', 'vertical', 'horizontal'] as const) {
      await setView({ rtl: false });
      const horizontal = placement === 'horizontal';
      await page.setViewportSize(horizontal ? { width: 500, height: 300 } : { width: 361, height: 340 });
      await page.goto(`/datepicker/positioning?placement=${placement}&anchor=${horizontal ? 'start' : 'bottom'}`);
      await page.getByRole('textbox', { name: 'Date to pick' }).click();
      await expect(page.locator('ngb-datepicker')).toBeVisible();
      await page.mouse.move(0, 0);
      await snapshot.expect({ fullViewport: true, suffix: placement });
      await page.keyboard.press('Escape');
      await expect(page.locator('ngb-datepicker')).toBeHidden();
    }

    await setView({ rtl: true });
    await page.setViewportSize({ width: 500, height: 300 });
    await page.goto('/datepicker/positioning?placement=horizontal&anchor=start');
    await page.getByRole('textbox', { name: 'Date to pick' }).click();
    await expect(page.locator('ngb-datepicker')).toBeVisible();
    await page.mouse.move(0, 0);
    await snapshot.expect({ fullViewport: true, suffix: 'horizontal' });
  });
});
