import type { State } from '@design-factory/playwright-testing';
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
        await page.goto(`/buttongroup/radio?appearance=${appearance}&mirror=${mirror}`);

        const cell = page.locator('.demo-cell').nth(1); // md element
        const resetButton = page.locator('button', { hasText: 'Reset' });
        const buttonGroup = ButtonGroupPO.get(1);
        const firstButton = buttonGroup.getButton(0);
        const firstRadio = buttonGroup.getRadio(0);
        const focusTarget = async () => {
          await firstRadio.focus();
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
        await page.goto(`/buttongroup/radio?appearance=${appearance}&mirror=${mirror}&required=true`);
        await firstRadio.focus();
        await firstRadio.blur();
        // the error must not be visible in the radio group (UX guideline),
        // so the suffix is the same as the unchecked state
        await snapshot.expectForStates(firstButton, states, {
          target: cell,
          suffix: `${appearance}-unchecked`,
          snapshotTheme,
          focusTarget
        });
        await page.goto(`/buttongroup/radio?appearance=${appearance}&mirror=${mirror}&invalid=true&initialValue=one`);
        await firstRadio.focus();
        await firstRadio.blur();
        // the error must not be visible in the radio group (UX guideline):
        // so the suffix is the same as the checked state
        await snapshot.expectForStates(firstButton, states, {
          target: cell,
          suffix: `${appearance}-checked`,
          snapshotTheme,
          focusTarget
        });
        await page.goto(`/buttongroup/radio?appearance=${appearance}&mirror=${mirror}&disabled=true&initialValue=one`);
        await snapshot.expect({
          target: cell,
          suffix: `${appearance}-disabled`,
          snapshotTheme,
          focusTarget
        });
      }
    });
  }
}

test('spaced', async ({ page, snapshot, setView, legacy }) => {
  await setView({ media: 'xs' });
  await page.goto(`/buttongroup/radio?spaced=true`);
  const target = page.locator('.demo-grid');
  await snapshot.expect({
    target,
    suffix: `spaced-horizontal`
  });
  if (!legacy) {
    await page.goto(`/buttongroup/radio?spaced=true&orientation=vertical`);
    await snapshot.expect({
      target,
      suffix: `spaced-vertical`
    });
  }
});

test('basic axe and a11y snapshot', async ({ page, axe, snapshot, setView }) => {
  for (const theme of themes) {
    await setView({ media: 'xs', theme });
    await page.goto('/buttongroup/radio?initialValue=one');
    await axe();
  }
  await snapshot.expectA11y();
});
