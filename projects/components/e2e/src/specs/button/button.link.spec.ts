import { test } from '../../test';

test('link screenshots and a11y', async ({ page, axe, snapshot, setView }) => {
  await setView({ media: 'sm' });
  await page.goto('/button/links');
  await snapshot.expect({ target: page.locator('#default') });
  await snapshot.expect({ target: page.locator('#mirror'), suffix: 'mirror' });
  await axe();

  await setView({ media: 'sm', theme: 'dark' });
  await snapshot.expect({ target: page.locator('#default') });
  await axe();
  await snapshot.expectA11y();
});

test('link state screenshots', async ({ page, snapshot, setView }) => {
  await setView({ media: 'sm' });
  await page.goto('/button/links');

  for (const id of ['primary-outline', 'icon-primary-outline', 'mirror-primary-outline'] as const) {
    const cell = page.locator(`#${id}`);
    const link = cell.locator('a');
    await snapshot.expectForStates(link, ['focus', 'hover', 'active', 'focus:hover'] as const, {
      target: cell,
      suffix: id
    });
  }
});
