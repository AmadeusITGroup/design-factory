import { expect } from '@playwright/test';
import { test } from '../../test';

test('overlays escape clipping, flip above and keep long lists usable @non-legacy', async ({
  page,
  snapshot,
  setView,
  axe,
  SelectPO
}) => {
  await setView({ media: 'sm' });
  await page.goto('/select/overlay');
  const clippedPO = SelectPO.get(0);
  const clipped = clippedPO.trigger;
  await clippedPO.open();
  const popup = await clippedPO.getPopup();
  await expect(page.locator('body').locator(':scope > df-select-window').and(popup)).toBeVisible();
  await snapshot.expect({ suffix: 'clipping', fullViewport: true });
  await clipped.press('End');
  await expect(await clippedPO.getOption('City 40')).toBeInViewport();
  await clipped.press('Enter');
  await expect(clipped).toHaveText('City 40');
  const bottomPO = SelectPO.get(1);
  const bottom = bottomPO.trigger;
  await bottomPO.open();
  await expect(await bottomPO.getOption('City 40')).toBeInViewport();
  await snapshot.expect({ suffix: 'above', fullViewport: true });
  // The final visible row is partially clipped by the scroll viewport.
  await axe({ selector: 'df-select-window', ignoreIncomplete: ['color-contrast'] });
  await bottom.press('Escape');
  await setView({ rtl: true });
  await clippedPO.open();
  await snapshot.expect({ suffix: 'rtl', fullViewport: true });
});

test('popup stays inside the nearest dialog and Escape does not close either dialog @non-legacy', async ({
  page,
  snapshot,
  setView,
  axe,
  SelectPO
}) => {
  await setView({ media: 'sm' });
  await page.goto('/select/overlay');
  await page.getByRole('button', { name: 'Open dialog', exact: true }).click();
  await page.getByRole('button', { name: 'Open nested dialog', exact: true }).click();
  const nested = page.getByRole('dialog', { name: 'Nested city dialog' });
  const po = SelectPO.get(1);
  const select = po.trigger;
  await po.open();
  const popup = await po.getPopup();
  await expect(nested.locator(':scope > df-select-window').and(popup)).toBeVisible();
  await snapshot.expect({ suffix: 'nested-dialog', fullViewport: true });
  // The final visible row is partially clipped by the scroll viewport.
  await axe({ selector: 'df-select-window', ignoreIncomplete: ['color-contrast'] });
  await select.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(2);
  await expect(select).toBeFocused();
  await expect(popup).toHaveCount(0);

  await po.open();
  const option = await po.getOption('City 5');
  await expect
    .poll(async () => {
      const surface = (await nested.locator('.df-modal-surface').boundingBox())!;
      return (await option.boundingBox())!.y - (surface.y + surface.height);
    })
    .toBeGreaterThan(0);
  await option.click();
  await expect(select).toHaveText('City 5');
  await expect(page.getByRole('dialog')).toHaveCount(2);
});
