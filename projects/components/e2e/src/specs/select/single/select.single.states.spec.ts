import { expect } from '@playwright/test';
import { test } from '../../../test';

for (const theme of ['light', 'dark'] as const) {
  for (const state of ['default', 'disabled', 'readonly']) {
    for (const filled of [false, true]) {
      test(`${state} ${filled ? 'filled' : 'empty'} ${theme} @non-legacy`, async ({
        page,
        snapshot,
        setView,
        axe,
        SelectPO
      }) => {
        await setView({ media: 'xs', theme });
        const po = SelectPO.get();
        const select = po.trigger;
        await page.goto(`/select/single/basic?${state}=true${filled ? '&model=london' : ''}`);
        await snapshot.expect({ suffix: `${state}-${filled ? 'filled' : 'empty'}` });
        if (theme === 'light' && filled) {
          await snapshot.expectA11y(undefined, { suffix: state === 'default' ? 'filled-closed' : state });
        }
        if (filled) {
          await axe();
        }
        if (state === 'disabled') {
          await expect(select).toBeDisabled();
        } else if (state === 'readonly') {
          await select.focus();
          await select.press('ArrowDown');
          await select.press('p');
          await expect(select).toHaveAttribute('aria-expanded', 'false');
          await expect(select).toHaveAttribute('aria-readonly', 'true');
        }
        await expect(select).toHaveText(filled ? 'London' : 'Select cities');
        await expect(po.clearButton).toHaveCount(filled && state === 'default' ? 1 : 0);
      });
    }
  }

  test(`clearing and invalid states ${theme} @non-legacy`, async ({ page, snapshot, setView, SelectPO }) => {
    await setView({ media: 'xs', theme });
    const po = SelectPO.get();
    const select = po.trigger;
    await page.goto('/select/single/basic?model=london');
    const clear = po.clearButton;
    await snapshot.expectForStates(clear, ['hover', 'focus', 'focus:hover', 'active'], { suffix: 'clear' });
    await clear.click();
    await page.getByRole('button', { name: 'After select' }).focus();
    await expect(page.getByText('A city is required', { exact: true })).toBeVisible();
    await snapshot.expect({ suffix: 'invalid' });
    await snapshot.expectForStates(select, ['focus'], { suffix: 'invalid' });
    if (theme === 'light') {
      await snapshot.expectA11y(undefined, { suffix: 'invalid' });
    }
  });

  test(`selected option states ${theme} @non-legacy`, async ({ page, snapshot, setView, SelectPO }) => {
    await setView({ media: 'xs', theme });
    await page.goto('/select/single/basic?model=london');
    const po = SelectPO.get();
    const select = po.trigger;
    await po.open();
    await page.mouse.move(0, 0);
    await snapshot.expect({
      suffix: 'selected-opened',
      crop: { target: page.locator('.select-example').or(await po.getPopup()), padding: 8 }
    });
    if (theme === 'light') {
      await snapshot.expectA11y(undefined, { suffix: 'filled-opened' });
    }
    const crop = { target: await po.getPopup(), padding: 4 };
    await (await po.getOption('London')).hover();
    await snapshot.expect({ crop, suffix: 'selected-hover' });
    await select.press('ArrowDown');
    await snapshot.expect({ crop, suffix: 'hover-and-keyboard-focus' });
    await (await po.getOption('Berlin')).hover();
    await snapshot.expect({ crop, suffix: 'disabled-hover' });
  });
}
