import { test } from '../../test';

const ids = [
  'primary-solid',
  'primary-outline',
  'primary-text',
  'danger-solid',
  'danger-outline',
  'danger-text'
] as const;
const themes = ['light', 'dark'] as const;

test('basic screenshots', async ({ page, snapshot, setView }) => {
  for (const theme of themes) {
    await setView({ media: 'md', theme });
    await page.goto('/button/basic');

    for (const id of ids) {
      await snapshot.expect({ target: page.locator(`#${id}`), suffix: id });
    }
  }
});

for (const theme of themes) {
  test(`basic state screenshots (${theme})`, async ({ page, snapshot, setView }) => {
    await setView({ media: 'md', theme });
    await page.goto('/button/basic');

    for (const id of ids) {
      const cell = page.locator(`#${id}`);
      const button = cell.locator('button');
      await snapshot.expectForStates(button, ['focus', 'hover', 'active', 'focus:hover', 'focus:active'] as const, {
        target: cell,
        suffix: id
      });
    }
  });
}

test('basic axe and a11y snapshot', async ({ page, axe, snapshot, setView }) => {
  await setView({ media: 'md' });
  await page.goto('/button/basic');
  await axe();
  await setView({ media: 'md', theme: 'dark' });
  await axe();
  await snapshot.expectA11y();
});
