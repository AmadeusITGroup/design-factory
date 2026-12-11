import { test } from '../../test';

test('focusable screenshots @legacy', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme });
    await page.goto('/card/focusable');
    await snapshot.expect({ target: page.locator('#card-focusable') });
  }
});

test('focusable state screenshots @legacy', async ({ page, snapshot }) => {
  await page.goto('/card/focusable');
  const card = page.locator('.card').first();
  await snapshot.expectForStates(card, ['hover', 'focus', 'focus:hover', 'active'], {
    crop: { target: card, padding: 8 }
  });
});

test('focusable axe and a11y snapshot @legacy', async ({ page, axe, snapshot, setView }) => {
  await page.goto('/card/focusable');
  await axe();
  await setView({ theme: 'dark' });
  await axe();
  await snapshot.expectA11y();
});
