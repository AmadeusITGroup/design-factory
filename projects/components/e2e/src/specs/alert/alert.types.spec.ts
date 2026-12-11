import { test } from '../../test';

const types = ['success', 'danger', 'info', 'warning', 'tip'] as const;

test('types', async ({ snapshot, page, setView, axe }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme, media: 'xs' });
    await page.goto('/alert/types');

    for (const type of types) {
      await snapshot.expect({
        target: page.locator(`#${type}`),
        suffix: type
      });
    }

    await axe();
  }

  await setView({ rtl: true, theme: 'light', media: 'xs' });
  await page.goto('/alert/types');
  await snapshot.expect({
    target: page.locator('#success'),
    suffix: 'success'
  });
});
