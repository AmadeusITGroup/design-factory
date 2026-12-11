import { test } from '../../../test';

for (const view of [{ theme: 'light' }, { theme: 'dark' }, { theme: 'light', rtl: true }] as const) {
  test(`basic ${JSON.stringify(view)} @non-legacy`, async ({ page, snapshot, setView, axe, MultiSelectPO }) => {
    await setView({ media: 'xs', ...view });
    await page.goto('/select/multi/basic');
    await snapshot.expect();
    if (view.theme === 'light' && !('rtl' in view)) {
      await snapshot.expectA11y(undefined, { suffix: 'unfilled-closed' });
    }
    await axe();
    const select = MultiSelectPO.get();
    await select.open();
    await page.mouse.move(0, 0);
    await snapshot.expect({
      suffix: 'opened',
      crop: { target: page.locator('.select-example').or(await select.getPopup()), padding: 8 }
    });
    // The final visible row is partially clipped by the scroll viewport.
    await axe({ selector: 'df-select-window', ignoreIncomplete: ['color-contrast'] });
  });
}
