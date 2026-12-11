import { State } from '@design-factory/playwright-testing';
import { test } from '../../test';

const states: State[] = ['hover', 'focus', 'focus:hover', 'active', 'focus:active'];
const appearances = ['outline', 'solid'] as const;
const themes = ['dark', 'light'] as const;

// Keep normal and mirrored cases that share screenshot references in the same test.
for (const appearance of appearances) {
  for (const snapshotTheme of themes) {
    test(`basic state screenshots (${appearance}, ${snapshotTheme})`, async ({
      page,
      snapshot,
      setView,
      ButtonGroupPO,
      legacy
    }) => {
      for (const mirror of legacy ? [false] : [false, true]) {
        const theme = mirror ? (snapshotTheme === 'light' ? 'dark' : 'light') : snapshotTheme;
        await setView({ media: 'md', theme });
        await page.goto(`/buttongroup/checkbox?appearance=${appearance}&mirror=${mirror}`);

        const cell = page.locator('.demo-cell').nth(1); // md element
        const resetButton = page.locator('button', { hasText: 'Reset' });
        const buttonGroup = ButtonGroupPO.get(1);
        const firstButton = buttonGroup.getButton(0);
        const firstCheckbox = buttonGroup.getCheckbox(0);
        const focusTarget = async () => {
          await firstCheckbox.focus();
          await page.keyboard.press('Shift+Tab');
          await page.keyboard.press('Tab');
        };

        await snapshot.expectForStates(firstButton, states, {
          target: cell,
          suffix: `${appearance}-unchecked`,
          snapshotTheme,
          focusTarget
        });
        await firstButton.click();
        await snapshot.expectForStates(firstButton, states, {
          target: cell,
          suffix: `${appearance}-checked`,
          snapshotTheme,
          focusTarget
        });
        await resetButton.click();
        await page.goto(
          `/buttongroup/checkbox?appearance=${appearance}&mirror=${mirror}&disabled=true&initialValue=true`
        );
        await snapshot.expect({
          target: cell,
          suffix: `${appearance}-disabled`,
          snapshotTheme
        });
      }
    });
  }
}

test('individual item disabled screenshots @non-legacy', async ({ page, snapshot, setView, ButtonGroupPO }) => {
  for (const theme of themes) {
    await setView({ media: 'md', theme });
    await page.goto('/buttongroup/checkbox?itemDisabled=true');
    const cell = page.locator('.demo-cell').nth(1); // md element
    const buttonGroup = ButtonGroupPO.get(1);
    const disabledButton = buttonGroup.getButton(2); // "three" is the always-disabled item
    await snapshot.expect({
      target: cell,
      suffix: 'item-disabled'
    });
    await disabledButton.hover();
    await snapshot.expect({
      target: cell,
      suffix: 'item-disabled-hover'
    });
  }
});

test('spaced', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto(`/buttongroup/checkbox?spaced=true`);
  const target = page.locator('.demo-grid');
  await snapshot.expect({
    target,
    suffix: `spaced-horizontal`
  });
  await page.goto(`/buttongroup/checkbox?spaced=true&orientation=vertical`);
  await snapshot.expect({
    target,
    suffix: `spaced-vertical`
  });
});

test('basic axe and a11y snapshot', async ({ page, axe, snapshot, setView }) => {
  for (const theme of themes) {
    await setView({ media: 'xs', theme });
    await page.goto('/buttongroup/checkbox?initialValue=true');
    await axe();
  }
  await snapshot.expectA11y();
});
