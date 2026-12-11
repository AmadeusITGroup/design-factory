import { expect } from '@playwright/test';
import { test } from '../../test';

test.describe('tree toggle', () => {
  test('expanded in dark mode @legacy', async ({ page, snapshot, setView, TreePO }) => {
    await setView({ media: 'sm', height: 900, theme: 'dark' });
    await page.goto('/tree/toggle');
    await snapshot.expect({ crop: { target: TreePO.get().locatorRoot, padding: 8 }, suffix: 'expanded' });
  });

  test('expanded and collapsed states @legacy', async ({ page, snapshot, TreePO, setView, blurActiveElement }) => {
    await setView({ media: 'sm', height: 900 });
    await page.goto('/tree/toggle');
    const tree = TreePO.get();
    const toggle = tree.toggles.first();
    for (const state of ['expanded', 'collapsed']) {
      await expect(tree.items.first()).toHaveAttribute('aria-expanded', String(state === 'expanded'));
      await snapshot.expect({ crop: { target: tree.locatorRoot, padding: 8 }, suffix: state });
      await snapshot.expectForStates(toggle, ['hover', 'focus', 'focus:hover', 'active'], {
        crop: { target: state === 'expanded' ? toggle : tree.locatorRoot, padding: 8 },
        suffix: state
      });
      if (state === 'expanded') {
        await toggle.click();
        await page.mouse.move(0, 0);
        await blurActiveElement();
      }
    }
  });
});

test('toggle axe @legacy', async ({ page, axe, setView, TreePO }) => {
  await page.goto('/tree/toggle');
  await expect(TreePO.get().locatorRoot).toBeVisible();
  const selector = 'e2e-basic-tree';
  await axe({ selector });
  await setView({ theme: 'dark' });
  await axe({ selector });
});
