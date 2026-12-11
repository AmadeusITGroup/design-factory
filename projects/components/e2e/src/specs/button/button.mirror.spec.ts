import { test } from '../../test';

test('mirror text screenshots', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/button/mirror');

  for (const id of [
    'primary-solid',
    'primary-outline',
    'primary-text',
    'danger-solid',
    'danger-outline',
    'danger-text'
  ] as const) {
    await snapshot.expect({ target: page.locator(`#${id}`), suffix: id });
  }
});

test('mirror icon-only screenshots', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/button/mirror');

  for (const id of ['icon-primary', 'icon-neutral', 'icon-danger'] as const) {
    await snapshot.expect({ target: page.locator(`#${id}`), suffix: id });
  }
});

test('mirror state screenshots', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/button/mirror');

  for (const id of ['primary-solid', 'primary-outline', 'primary-text', 'icon-neutral-solid'] as const) {
    const cell = page.locator(`#${id}`);
    const button = cell.locator('button');
    await snapshot.expectForStates(button, ['focus', 'hover', 'active', 'focus:hover', 'focus:active'] as const, {
      target: cell,
      suffix: id
    });
  }
});

test('mirror axe', async ({ page, axe, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/button/mirror');
  await axe();
  await setView({ media: 'xs', theme: 'dark' });
  await axe();
});
