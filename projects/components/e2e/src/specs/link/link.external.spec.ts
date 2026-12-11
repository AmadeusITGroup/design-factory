import { test } from '../../test';

test('external screenshots @non-legacy', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'md', theme });
    await page.goto('/link/external');

    for (const id of ['absolute-href', 'mailto-href', 'external-input'] as const) {
      await snapshot.expect({ target: page.locator(`[test-id="${id}"]`), suffix: id });
    }
  }
});

test('external disabled screenshot @non-legacy', async ({ page, snapshot, setView }) => {
  await setView({ media: 'md' });
  await page.goto('/link/external');
  await snapshot.expect({ target: page.locator('[test-id="external-disabled"]'), suffix: 'disabled' });
});

test('external state screenshots @non-legacy', async ({ page, snapshot, setView }) => {
  await setView({ media: 'md', theme: 'light' });
  await page.goto('/link/external');

  const link = page.locator('[test-id="external-input"] a');
  await snapshot.expectForStates(link, ['focus', 'hover', 'active', 'focus:hover'] as const, {
    target: page.locator('[test-id="external-input"]'),
    suffix: 'external-input'
  });
});

test('external rtl screenshot @non-legacy', async ({ page, snapshot, setView }) => {
  await setView({ media: 'md', rtl: true });
  await page.goto('/link/external');
  await snapshot.expect({ target: page.locator('[test-id="absolute-href"]') });
});

test('external axe and a11y snapshot @non-legacy', async ({ page, axe, snapshot, setView }) => {
  await setView({ media: 'md' });
  await page.goto('/link/external');
  await axe();
  await setView({ media: 'md', theme: 'dark' });
  await axe();
  await snapshot.expectA11y();
});
