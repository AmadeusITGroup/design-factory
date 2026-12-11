import { test } from '../../test';

test('group screenshots @legacy', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme });
    await page.goto('/card/group');
    await snapshot.expect({ target: page.locator('#card-group') });
  }

  // Known legacy issue: in RTL, the inner borders are doubled and the outer left border is missing.
  await setView({ theme: 'light', rtl: true });
  await page.goto('/card/group');
  await snapshot.expect({ target: page.locator('#card-group') });

  // Below the sm breakpoint, the cards are stacked instead of joined.
  await setView({ rtl: false, media: 'xs' });
  await page.goto('/card/group');
  await snapshot.expect({ target: page.locator('#card-group') });
});

test('group axe and a11y snapshot @legacy', async ({ page, axe, snapshot, setView }) => {
  await page.goto('/card/group');
  await axe();
  await setView({ theme: 'dark' });
  await axe();
  await snapshot.expectA11y();
});
