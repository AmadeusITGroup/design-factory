import { test } from '../../test';

test('split button', async ({ snapshot, page, setView }) => {
  const locatorContainer = page.locator('#container');
  const locatorBtnGroup = locatorContainer.locator('.btn-group, .df-btn-group').first();
  await page.goto('/dropdown/split');

  for (const rtl of [false, true] as const) {
    await setView({ rtl });
    await snapshot.expect({
      target: locatorBtnGroup,
      suffix: 'closed'
    });
    await page.locator('#btn-open').click();
    await snapshot.expect({
      target: locatorContainer,
      suffix: 'open'
    });
    await page.locator('#btn-close').click();
  }
});

test('themes', async ({ snapshot, page, setView }) => {
  const locatorContainer = page.locator('#container');
  const locatorBtnGroup = locatorContainer.locator('.btn-group, .df-btn-group').first();

  for (const theme of ['light', 'dark'] as const) {
    for (const appearance of ['solid', 'outline'] as const) {
      await setView({ theme });
      await page.goto(`/dropdown/split?appearance=${appearance}`);
      await snapshot.expect({
        target: locatorBtnGroup,
        suffix: appearance
      });
    }
  }
});
