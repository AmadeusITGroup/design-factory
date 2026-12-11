import { expect, type Locator, type Page } from '@playwright/test';
import { test } from '../../test';

const longLabel = 'A very long link label that cannot fit in the sidenav width at all';

// The sidenav is sized to its content: resize it so the long label is truncated
async function truncateLongLabel(page: Page, sidenavPO: { resizeButton: Locator }) {
  const bbox = (await sidenavPO.resizeButton.boundingBox())!;
  await page.mouse.move(bbox.x + bbox.width / 2, bbox.y + bbox.height / 2);
  await page.mouse.down();
  await page.mouse.move(250, bbox.y + bbox.height / 2);
  await page.mouse.up();
}

test.describe('sidenav tooltip @non-legacy', () => {
  test.beforeEach(async ({ setView }) => {
    await setView({ media: 'lg', height: 600 });
  });

  test('should show the label tooltip on minimized icons and only on truncated labels when expanded', async ({
    page,
    SidenavPO,
    TooltipPO
  }) => {
    await page.goto('sidenav/tooltip');
    const sidenavPO = SidenavPO.get();
    const tooltip = TooltipPO.get().tooltip;

    await truncateLongLabel(page, sidenavPO);

    // Expanded: only the truncated label shows a tooltip
    await sidenavPO.sidenavLink.first().hover();
    await expect(tooltip).toBeHidden();
    await sidenavPO.sidenavLink.nth(1).hover();
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveText(longLabel);
    await page.keyboard.press('Escape');
    await expect(tooltip).toBeHidden();

    // Minimized: hover and keyboard focus show the full label on every icon
    await sidenavPO.collapseButton.click();
    await expect(sidenavPO.sidenavLabel.first()).not.toBeVisible();
    await sidenavPO.sidenavLink.first().hover();
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveText('Short');
    await page.mouse.move(500, 400);
    await expect(tooltip).toBeHidden();

    await sidenavPO.sidenavLink.first().focus();
    await page.keyboard.press('Tab');
    await expect(sidenavPO.sidenavLink.nth(1)).toBeFocused();
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveText(longLabel);
    await page.keyboard.press('Escape');
    await expect(tooltip).toBeHidden();
  });

  for (const theme of ['light', 'dark'] as const) {
    test(`sidenav ${theme} tooltip screenshots`, async ({ page, setView, SidenavPO, TooltipPO, snapshot }) => {
      await setView({ media: 'lg', height: 600, theme });
      await page.goto('sidenav/tooltip');
      const sidenavPO = SidenavPO.get();
      const tooltip = TooltipPO.get().tooltip;
      const crop = { target: sidenavPO.drawerContent.or(tooltip) };

      await truncateLongLabel(page, sidenavPO);
      await sidenavPO.sidenavLink.nth(1).hover();
      await expect(tooltip).toBeVisible();
      await expect(tooltip).toHaveText(longLabel);
      await snapshot.expect({ suffix: 'truncated', crop });
      await page.mouse.move(500, 400);
      await expect(tooltip).toBeHidden();

      await sidenavPO.collapseButton.click();
      await expect(sidenavPO.sidenavLabel.first()).not.toBeVisible();
      await sidenavPO.sidenavLink.first().hover();
      await expect(tooltip).toBeVisible();
      await expect(tooltip).toHaveText('Short');
      await snapshot.expect({ suffix: 'minimized', crop });
    });
  }
});
