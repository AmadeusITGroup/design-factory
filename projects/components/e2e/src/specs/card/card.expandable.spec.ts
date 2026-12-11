import { test } from '../../test';

test('expandable screenshots @legacy', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme });
    await page.goto('/card/expandable');
    await snapshot.expect({ target: page.locator('#card-expandable') });
  }
});

test('expandable axe and a11y snapshot @legacy', async ({ page, axe, snapshot, setView }) => {
  await page.goto('/card/expandable');
  await axe();
  await setView({ theme: 'dark' });
  await axe();
  await snapshot.expectA11y();
});
