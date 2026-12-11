import { test } from '../../test';

test('with-icon', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/button/with-icon');
  await snapshot.expect();
});

test('with-icon rtl', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs', rtl: true });
  await page.goto('/button/with-icon');
  await snapshot.expect();
});

test('with-icon axe and a11y snapshot', async ({ page, axe, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/button/with-icon');
  await axe();
  await setView({ media: 'xs', theme: 'dark' });
  await axe();
  await snapshot.expectA11y();
});
