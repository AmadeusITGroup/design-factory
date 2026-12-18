import type { Page } from '@playwright/test';
import type { DfSelectPO } from '@design-factory/page-objects';
import { test } from '../../test';

// Crops to the opened field and its popup, so the screenshot stays focused on the popup width.
const openAndCrop = async (page: Page, po: DfSelectPO, index: number) => {
  await po.open();
  await page.mouse.move(0, 0);
  return {
    target: page
      .locator('df-form-field')
      .nth(index)
      .or(await po.getPopup()),
    padding: 8
  };
};

test('popup width follows the trigger by default and grows to fit content on demand @non-legacy', async ({
  page,
  snapshot,
  setView,
  axe,
  SelectPO
}) => {
  await setView({ media: 'sm' });
  await page.goto('/select/popup-width');
  for (const [index, suffix] of ['trigger', 'content', 'content-capped'].entries()) {
    const po = SelectPO.get(index);
    await snapshot.expect({ suffix, crop: await openAndCrop(page, po, index) });
    // The popup overlaps the fields below it, so axe cannot resolve their background colors.
    await axe({ selector: 'df-select-window', ignoreIncomplete: ['color-contrast'] });
    await po.trigger.press('Escape');
  }
});

test('content popup width in RTL @non-legacy', async ({ page, snapshot, setView, SelectPO }) => {
  await setView({ media: 'sm', rtl: true });
  await page.goto('/select/popup-width');
  await snapshot.expect({ suffix: 'content', crop: await openAndCrop(page, SelectPO.get(1), 1) });
});
