import { test } from '../../../test';

test('sizes @non-legacy', async ({ page, snapshot, setView, SelectPO }) => {
  await setView({ media: 'md', theme: 'light', rtl: false });
  await page.goto('/select/single/sizes');
  await snapshot.expect();
  for (const [sizeIndex, size] of ['sm', 'md', 'lg'].entries()) {
    for (const [variantIndex, variant] of ['single', 'empty'].entries()) {
      const select = SelectPO.get(sizeIndex * 2 + variantIndex);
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
