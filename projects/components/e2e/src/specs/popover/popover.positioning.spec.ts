import { expect } from '@playwright/test';
import { test } from '../../test';

const edgeCases = [
  { trigger: 'Top edge', suffix: 'top-edge', flippedTo: 'bottom' },
  { trigger: 'Bottom edge', suffix: 'bottom-edge', flippedTo: 'top' },
  { trigger: 'Left edge', suffix: 'left-edge', flippedTo: 'right' },
  { trigger: 'Right edge', suffix: 'right-edge', flippedTo: 'left' },
  { trigger: 'Auto corner', suffix: 'auto-corner', flippedTo: 'bottom' }
] as const;

test('positioning @non-legacy', async ({ page, PopoverPO, snapshot, setView }) => {
  await setView({ media: 'md' });
  await page.goto('/popover/positioning');

  const viewport = page.viewportSize();
  if (!viewport) {
    throw new Error('Expected a viewport size');
  }

  for (const { trigger, suffix, flippedTo } of edgeCases) {
    const triggerElement = page.getByRole('button', { name: trigger, exact: true });
    await triggerElement.click();
    const popover = PopoverPO.get().popover;
    await expect(popover).toBeVisible();

    const triggerBox = await triggerElement.boundingBox();
    const popoverBox = await popover.boundingBox();
    if (!triggerBox || !popoverBox) {
      throw new Error('Expected trigger and popover bounding boxes');
    }

    if (flippedTo === 'bottom') {
      expect(popoverBox.y).toBeGreaterThanOrEqual(triggerBox.y + triggerBox.height);
    } else if (flippedTo === 'top') {
      expect(popoverBox.y + popoverBox.height).toBeLessThanOrEqual(triggerBox.y);
    } else if (flippedTo === 'right') {
      expect(popoverBox.x).toBeGreaterThanOrEqual(triggerBox.x + triggerBox.width);
    } else {
      expect(popoverBox.x + popoverBox.width).toBeLessThanOrEqual(triggerBox.x);
    }

    expect(popoverBox.x).toBeGreaterThanOrEqual(0);
    expect(popoverBox.y).toBeGreaterThanOrEqual(0);
    expect(popoverBox.x + popoverBox.width).toBeLessThanOrEqual(viewport.width);
    expect(popoverBox.y + popoverBox.height).toBeLessThanOrEqual(viewport.height);

    await snapshot.expect({ suffix });
    await page.keyboard.press('Escape');
    await expect(popover).toBeHidden();
  }
});

test('keeps its max-content width near the right edge of a relative container @non-legacy', async ({
  page,
  PopoverPO,
  setView
}) => {
  await setView({ media: 'md' });
  await page.goto('/popover/container-edge');

  await page.getByRole('button', { name: 'Container edge', exact: true }).click();

  const popoverPO = PopoverPO.get();
  await popoverPO.expectStableInViewport();

  const headerLineCount = await popoverPO.popover.locator('df-popover-header').evaluate((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    return new Set(Array.from(range.getClientRects(), (rect) => Math.round(rect.top))).size;
  });
  expect(headerLineCount).toBe(1);
});

test('stays inside a narrow viewport with a stable size and position @non-legacy', async ({ page, PopoverPO }) => {
  await page.setViewportSize({ width: 268, height: 375 });
  await page.goto('/popover/narrow');
  await page.getByRole('button', { name: 'Narrow', exact: true }).click();
  await PopoverPO.get().expectStableInViewport();
});
