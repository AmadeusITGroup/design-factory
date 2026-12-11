import { test } from '../../test';

test('basic screenshots @non-legacy', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'md', theme });
    await page.goto('/link/basic');
    await snapshot.expect({ target: page.locator('[test-id="default"]'), suffix: 'default' });
  }
});

test('basic disabled screenshot @non-legacy', async ({ page, snapshot, setView }) => {
  await setView({ media: 'md' });
  await page.goto('/link/basic');
  await snapshot.expect({ target: page.locator('[test-id="disabled"]'), suffix: 'disabled' });
});

test('basic state screenshots @non-legacy', async ({ page, snapshot, setView }) => {
  await setView({ media: 'md', theme: 'light' });
  await page.goto('/link/basic');

  const link = page.locator('[test-id="default"] a');
  await snapshot.expectForStates(link, ['focus', 'hover', 'active', 'focus:hover'] as const, {
    target: page.locator('[test-id="default"]'),
    suffix: 'default'
  });
});

test('basic visited screenshot @non-legacy', async ({ page, snapshot, setView }) => {
  await setView({ media: 'md' });
  await page.goto('/link/basic');

  await snapshot.withVisitedState(page.locator('[test-id="default"] a'), async () => {
    await snapshot.expect({ target: page.locator('[test-id="default"]'), suffix: 'visited' });
  });
});

test('basic rtl screenshot @non-legacy', async ({ page, snapshot, setView }) => {
  await setView({ media: 'md', rtl: true });
  await page.goto('/link/basic');
  await snapshot.expect({ target: page.locator('[test-id="default"]') });
});

test('basic axe and a11y snapshot @non-legacy', async ({ page, axe, snapshot, setView }) => {
  await setView({ media: 'md' });
  await page.goto('/link/basic');
  await axe();
  await setView({ media: 'md', theme: 'dark' });
  await axe();
  await snapshot.expectA11y();
});
