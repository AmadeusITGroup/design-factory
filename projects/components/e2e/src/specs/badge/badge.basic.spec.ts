import { test } from '../../test';

const legacyGroupIds = [
  'badge-color-solid',
  'badge-color-soft',
  'badge-outline-default',
  'badge-icon-default',
  'badge-icon-soft',
  'badge-icon-mixed',
  'badge-dot'
];

test('badge groups @legacy', async ({ page, snapshot, setView }) => {
  await setView({ theme: 'light' });
  await page.goto('/badge/basic');

  for (const id of legacyGroupIds) {
    await snapshot.expect({ target: page.locator(`#${id}`), suffix: id });
  }
});

const nonLegacyGroupIds = ['df-badge-solid', 'df-badge-dot'];
const themes = ['light', 'dark'] as const;

test('badge groups @non-legacy', async ({ page, snapshot, setView }) => {
  await page.goto('/badge/basic');

  for (const theme of themes) {
    await setView({ theme });

    for (const id of nonLegacyGroupIds) {
      await snapshot.expect({ target: page.locator(`#${id}`), suffix: id });
    }
  }
});

test('badge-icon-example @non-legacy', async ({ page, snapshot, setView }) => {
  await page.goto('/badge/basic');
  await setView({ theme: 'light' });

  await snapshot.expect({ target: page.locator('#df-badge-icon'), suffix: 'df-badge-icon' });
});
