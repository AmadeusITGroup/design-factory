import { test } from '../../test';

test(`sidenav external links @non-legacy`, async ({ page, snapshot, setView }) => {
  await page.goto('/sidenav/external');
  await setView({ media: 'lg', height: 300 });
  await snapshot.expect();
});

test(`sidenav axe and a11y snapshot @non-legacy`, async ({ page, axe, snapshot, setView }) => {
  await setView({ media: 'lg', height: 300 });
  await page.goto('/sidenav/external');
  await snapshot.expectA11y();
  await axe();
  await setView({ theme: 'dark' });
  await axe();
});
