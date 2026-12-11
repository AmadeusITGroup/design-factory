import { test } from '../../test';

test(`appearance state screenshots`, async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'md', theme });
    await page.goto('/dropdown/toggle');

    for (const id of ['solid', 'outline', 'outline-transparent'] as const) {
      const cell = page.locator(`#${id}`);
      const button = cell.locator('button');
      await snapshot.expectForStates(button, ['focus', 'hover', 'active', 'focus:hover'] as const, {
        target: cell,
        suffix: id
      });
    }
  }
});

test(`icon`, async ({ page, snapshot, setView }) => {
  for (const rtl of [false, true] as const) {
    await setView({ rtl });
    await page.goto(`/dropdown/toggle`);
    await snapshot.expect({
      target: page.locator('#with-icon'),
      suffix: 'icon'
    });
  }
});
