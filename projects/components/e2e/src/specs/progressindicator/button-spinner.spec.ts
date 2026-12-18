import { expect } from '@playwright/test';
import { test } from '../../test';

const replacedLabel = '.df-btn:has(> .df-button-spinner-replace-label)';

test.describe('button spinner @non-legacy', () => {
  // Keep normal and mirrored cases that share screenshot references in the same test.
  test('visual variants and contrast', async ({ page, setView, snapshot, axe }) => {
    for (const snapshotTheme of ['light', 'dark'] as const) {
      for (const mirror of [false, true]) {
        // mirror swaps the visual theme: light+mirror looks like dark, dark+mirror looks like light.
        const theme = mirror ? (snapshotTheme === 'light' ? 'dark' : 'light') : snapshotTheme;
        await setView({ media: 'sm', theme });
        await page.goto(`/progressindicator/button?mirror=${mirror}`);
        const sections = mirror ? ['appearances'] : ['sizes', 'links', 'appearances', 'misc'];
        for (const section of sections) {
          await snapshot.expect({ target: page.locator(`#button-spinner-${section}`), suffix: section, snapshotTheme });
        }
        await axe({ selector: 'main', exclude: replacedLabel });
        // A replaced label stays in the layout under the spinner, so axe cannot compute its contrast.
        await axe({ selector: replacedLabel, ignoreIncomplete: ['color-contrast'] });
      }
    }
  });

  test('exposes the button names', async ({ page, snapshot }) => {
    await page.goto('/progressindicator/button');
    await snapshot.expectA11y(page.locator('#button-spinner-misc'));
  });

  test('keeps the button size when the label is replaced', async ({ page }) => {
    await page.goto('/progressindicator/button');
    const buttons = page
      .getByRole('button', { name: 'Save changes' })
      .or(page.getByRole('link', { name: 'Save changes' }));
    const sizes = () =>
      buttons.evaluateAll((elements) =>
        elements.map((element) => {
          const { width, height } = element.getBoundingClientRect();
          return [width, height];
        })
      );
    const loadingSizes = await sizes();
    expect(loadingSizes).toHaveLength(9);
    await page.locator('#loading-toggle').uncheck();
    expect(await sizes()).toEqual(loadingSizes);
  });
});
