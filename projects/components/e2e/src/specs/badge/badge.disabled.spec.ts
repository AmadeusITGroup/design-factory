import { test } from '../../test';

const themes = ['light', 'dark'] as const;

// `@angular`: React has no card or tabset yet, remove the tag once React has them.
test('badge in disabled containers @non-legacy @angular', async ({ page, snapshot, setView, axe }) => {
  await page.goto('/badge/disabled');

  for (const theme of themes) {
    await setView({ theme });
    await snapshot.expect({ target: page.locator('#df-badge-disabled') });
    await axe();
  }
});
