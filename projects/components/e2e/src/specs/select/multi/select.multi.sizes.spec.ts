import { test } from '../../../test';

test('sizes @non-legacy', async ({ page, snapshot, setView, MultiSelectPO }) => {
  await setView({ media: 'md', theme: 'light', rtl: false });
  await page.goto('/select/multi/sizes');
  await snapshot.expect();
  for (const [sizeIndex, size] of ['sm', 'md', 'lg'].entries()) {
    for (const [variantIndex, variant] of ['multi', 'empty'].entries()) {
      const select = MultiSelectPO.get(sizeIndex * 2 + variantIndex);
      await select.open();
      await page.mouse.move(0, 0);
      await snapshot.expect({
        suffix: `${size}-${variant}-opened`,
        crop: { target: page.locator('.select-sizes').or(await select.getPopup()), padding: 8 }
      });
      await select.close();
    }
  }
});
