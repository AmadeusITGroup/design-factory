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
        MultiSelectPO
      }) => {
        await setView({ media: 'xs', theme });
        const po = MultiSelectPO.get();
        const select = po.trigger;
        await page.goto(`/select/multi/basic?${state}=true${filled ? '&model=biot,nice,vallauris,grasse' : ''}`);
        await page.mouse.move(0, 0);
        await snapshot.expect({ suffix: `${state}-${filled ? 'filled' : 'empty'}` });
        if (theme === 'light' && filled) {
          await snapshot.expectA11y(undefined, { suffix: state === 'default' ? 'filled-closed' : state });
        }
        if (filled) {
          await axe();
        }
        await expect(page.getByRole('status', { name: 'Model' })).toHaveText(
          filled ? 'biot,nice,vallauris,grasse' : ''
        );
        if (state === 'disabled') {
          await expect(select).toBeDisabled();
          for (const tag of await po.tags.all()) {
            await expect(tag).toHaveAttribute('aria-disabled', 'true');
            await expect(tag).not.toHaveAttribute('tabindex');
          }
        } else if (state === 'readonly') {
          await expect(select).toHaveAttribute('aria-readonly', 'true');
          await select.focus();
          await select.press('ArrowDown');
          await select.press('b');
          await select.press('ArrowLeft');
          await expect(select).toBeFocused();
          await expect(select).toHaveAttribute('aria-expanded', 'false');
          await expect(po.disclosure).toHaveCount(0);
          await expect(po.tags).toHaveCount(filled ? 4 : 0);
          for (let index = 0; index < (await po.tags.count()); index++) {
            await expect(po.tagCloseButton(index)).toBeHidden();
          }
          await select.press('Tab');
          await expect(page.getByRole('button', { name: 'After select' })).toBeFocused();
        }
        await expect(po.clearButton).toHaveCount(filled && state === 'default' ? 1 : 0);
      });
    }
  }

  test(`clearing and invalid states ${theme} @non-legacy`, async ({ page, snapshot, setView, MultiSelectPO }) => {
    await setView({ media: 'xs', theme });
    const po = MultiSelectPO.get();
    const select = po.trigger;
    await page.goto('/select/multi/basic?model=nice');
    const clear = po.clearButton;
    await snapshot.expectForStates(clear, ['hover', 'focus', 'focus:hover', 'active'], { suffix: 'clear' });
    await clear.click();
    await page.getByRole('button', { name: 'After select' }).focus();
    await expect(page.getByText('At least one city is required', { exact: true })).toBeVisible();
    await snapshot.expect({ suffix: 'invalid' });
    await snapshot.expectForStates(select, ['focus'], { suffix: 'invalid' });
    if (theme === 'light') {
      await snapshot.expectA11y(undefined, { suffix: 'invalid' });
    }
  });

  test(`selected options and tag disclosure ${theme} @non-legacy`, async ({
    page,
    snapshot,
    setView,
    axe,
    MultiSelectPO
  }) => {
    await setView({ media: 'xs', theme });
    await page.goto('/select/multi/basic?model=biot,nice,vallauris,grasse');
    const po = MultiSelectPO.get();
    const select = po.trigger;
    const disclosure = po.disclosure;
    await disclosure.click();
    await page.mouse.move(0, 0);
    await snapshot.expect({ suffix: 'expanded' });
    await axe();
    await select.focus();
    await select.press('ArrowRight');
    await snapshot.expect({ suffix: 'tag-focus' });
    await expect(page.getByRole('tooltip')).toBeVisible();
    await snapshot.expect({
      suffix: 'tag-tooltip',
      crop: { target: page.locator('.select-example').or(page.getByRole('tooltip')), padding: 8 }
    });
    await page.keyboard.press('Escape');
    await po.open();
    await page.mouse.move(0, 0);
    const openedCrop = { target: page.locator('.select-example').or(await po.getPopup()), padding: 8 };
    await snapshot.expect({ suffix: 'expanded-opened', crop: openedCrop });
    const crop = { target: await po.getPopup(), padding: 4 };
    await (await po.getOption('Nice')).hover();
    await snapshot.expect({ crop, suffix: 'selected-hover' });
    await select.press('ArrowDown');
    await snapshot.expect({ crop, suffix: 'hover-and-keyboard-focus' });
    await (await po.getOption('Antibes')).hover();
    await snapshot.expect({ crop, suffix: 'disabled-hover' });
    await select.press('Escape');
    await disclosure.click();
    await po.open();
    await page.mouse.move(0, 0);
    await snapshot.expect({ suffix: 'collapsed-opened', crop: openedCrop });
    if (theme === 'light') {
      await snapshot.expectA11y(undefined, { suffix: 'filled-opened' });
    }
    await select.press('Escape');
    await page.goto('/select/multi/basic?model=biot,nice&clearable=false');
    await snapshot.expect({ suffix: 'not-clearable' });
    await expect(po.clearButton).toHaveCount(0);
  });
}
