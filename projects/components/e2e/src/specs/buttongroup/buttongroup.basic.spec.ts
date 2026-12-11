import { test } from '../../test';
import type { State } from '@design-factory/playwright-testing';

const themes = ['light', 'dark'] as const;

// Interactive states captured for the horizontal buttons.
const STATES: State[] = ['focus', 'hover', 'active', 'focus:hover', 'focus:active'];
// `<a dfButton>` links do not activate on `Space`, so the keyboard-active (`focus:active`) state would render
// identically to `focus`; it is button-only.
const LINK_STATES: State[] = STATES.filter((state) => state !== 'focus:active');

/**
 * URL variants exercised by the basic spec.
 * The Angular and React button group is tested with both `<button dfButton>` (`basic`) and `<a dfButton>` (`links`) content.
 * The legacy button group only has a `basic` route, so it is the single variant in legacy mode.
 */
function variants(legacy: boolean): readonly { url: string; suffix?: string; states: State[] }[] {
  return legacy
    ? [{ url: 'basic', states: STATES }]
    : [
        { url: 'basic', states: STATES },
        { url: 'links', suffix: 'links', states: LINK_STATES }
      ];
}

test('basic screenshots', async ({ page, snapshot, setView, legacy }) => {
  for (const variant of variants(legacy)) {
    for (const theme of themes) {
      await setView({ media: 'md', theme });
      await page.goto(`/buttongroup/${variant.url}`);

      await snapshot.expect({ target: page.locator('#horizontal'), suffix: 'horizontal' });
      await snapshot.expect({ target: page.locator('#vertical'), suffix: 'vertical' });
    }
  }
});

// Keep normal and mirrored states that share a screenshot reference in the same test.
for (const snapshotTheme of themes) {
  test(`basic state screenshots (${snapshotTheme})`, async ({ page, snapshot, setView, ButtonGroupPO, legacy }) => {
    for (const variant of variants(legacy)) {
      for (const mirror of legacy ? [false] : [false, true]) {
        const theme = mirror ? (snapshotTheme === 'light' ? 'dark' : 'light') : snapshotTheme;
        await setView({ media: 'md', theme });
        await page.goto(`/buttongroup/${variant.url}?mirror=${mirror}`);

        const cell = page.locator('#horizontal');
        // The horizontal group is the first button group on the page.
        const buttonGroup = ButtonGroupPO.get(0);

        const mainButton = buttonGroup.getButton(0);
        await snapshot.expectForStates(mainButton, variant.states, {
          target: cell,
          suffix: 'horizontal-main',
          snapshotTheme
        });

        const secondaryButton = buttonGroup.getButton(1);
        await snapshot.expectForStates(secondaryButton, variant.states, {
          target: cell,
          suffix: 'horizontal-secondary',
          snapshotTheme
        });
      }
    }
  });
}

test('basic axe and a11y snapshot', async ({ page, axe, snapshot, setView, legacy }) => {
  for (const variant of variants(legacy)) {
    await setView({ media: 'md' });
    await page.goto(`/buttongroup/${variant.url}`);
    await axe();
    await setView({ media: 'md', theme: 'dark' });
    await axe();
    await snapshot.expectA11y(undefined, { suffix: variant.suffix });
  }
});

test('disabled screenshots', async ({ page, snapshot, setView, legacy }) => {
  for (const variant of variants(legacy)) {
    for (const theme of themes) {
      for (const mirror of legacy ? [false] : [false, true]) {
        // mirror swaps the visual theme: light+mirror looks like dark, dark+mirror looks like light.
        const snapshotTheme = mirror ? (theme === 'light' ? 'dark' : 'light') : undefined;

        await setView({ media: 'md', theme });
        // Reuse the basic template with every button disabled.
        await page.goto(`/buttongroup/${variant.url}?disabled=all&mirror=${mirror}`);
        await snapshot.expect({
          target: page.locator('#horizontal'),
          suffix: 'disabled-horizontal',
          snapshotTheme
        });
        await snapshot.expect({
          target: page.locator('#vertical'),
          suffix: 'disabled-vertical',
          snapshotTheme
        });
      }
    }
  }
});

test('disabled axe and a11y snapshot', async ({ page, axe, snapshot, setView, legacy }) => {
  for (const variant of variants(legacy)) {
    await setView({ media: 'md' });
    await page.goto(`/buttongroup/${variant.url}?disabled=all`);
    await axe();
    await setView({ media: 'md', theme: 'dark' });
    await axe();
    await snapshot.expectA11y(page.locator('.demo-grid'), {
      suffix: `${variant.suffix ? variant.suffix + '-' : ''}disabled`
    });
  }
});
