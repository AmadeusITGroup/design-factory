import { test } from '../../test';
import { expect } from '@playwright/test';

test(`basic  @legacy`, async ({ page, snapshot, setView, TreePO }) => {
  for (const rtl of [false, true] as const) {
    for (const theme of ['light', 'dark'] as const) {
      await setView({ rtl, theme, media: 'xs' });
      await page.goto('/tree/basic');

      await snapshot.expect({ padding: 5 });

      // Expand root node
      await TreePO.get().toggles.first().click();
      await page.mouse.move(0, 0);
      await snapshot.expect({ suffix: 'first-expanded', padding: 5 });

      // Expand Node 1.3 to reveal level-3 children
      await TreePO.get().toggles.last().click();
      await page.mouse.move(0, 0);
      await snapshot.expect({ suffix: 'two-levels-expanded', padding: 5 });
    }
  }
});

test('basic keyboard navigation @legacy', async ({ page, TreePO }) => {
  await page.goto('/tree/basic');
  const treePO = TreePO.get();

  await treePO.toggles.first().focus();
  await page.keyboard.press('Enter');
  await expect(treePO.items.first()).toHaveAttribute('aria-expanded', 'true');

  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await page.keyboard.press('ArrowLeft'); // collapse the expanded child node
  await page.keyboard.press('ArrowLeft'); // focus the parent node
  await expect(treePO.toggles.first()).toBeFocused();
});

test('basic expand and collapse @legacy', async ({ page, TreePO }) => {
  await page.goto('/tree/basic');
  const treePO = TreePO.get();

  await expect(treePO.children).toHaveCount(0);

  await treePO.toggles.first().click();
  await expect(treePO.children).toHaveCount(1);

  await treePO.toggles.first().click();
  await expect(treePO.children).toHaveCount(0);
});

test('basic axe and a11y snapshot @legacy', async ({ page, axe, setView, snapshot, TreePO }) => {
  await page.goto('/tree/basic');
  await axe();
  await setView({ theme: 'dark' });
  await axe();

  const treePO = TreePO.get();
  await snapshot.expectA11y(treePO);

  await treePO.toggles.first().click();
  await snapshot.expectA11y(treePO, { suffix: 'first-expanded' });
});
