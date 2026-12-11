import { Locator } from '@playwright/test';
import { test } from '../../test';

const themes = ['light', 'dark'] as const;

/**
 * Move keyboard focus to `target` so it gets `:focus-visible` styling.
 * Focusing then cycling Shift+Tab / Tab makes the browser treat the focus as keyboard-driven.
 */
async function focusVisible(target: Locator): Promise<void> {
  await target.focus();
  await target.page().keyboard.press('Shift+Tab');
  await target.page().keyboard.press('Tab');
}

/** Park the mouse in the bottom-right corner and drop focus so no element keeps a stray state. */
async function resetState(target: Locator): Promise<void> {
  const page = target.page();
  const viewport = page.viewportSize();
  await page.mouse.move((viewport?.width ?? 1) - 1, (viewport?.height ?? 1) - 1);
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur?.());
}

/**
 * Render two adjacent buttons in interacting states and screenshot the surrounding cell.
 * Used to verify the focused/hovered button is lifted above its neighbour (z-index / focus ring).
 */
async function expectAdjacentStates(
  snapshot: { expect: (options: { target: Locator; suffix: string }) => Promise<void> },
  cell: Locator,
  focused: Locator,
  hovered: Locator,
  suffix: string
): Promise<void> {
  await focusVisible(focused);
  await hovered.hover();
  await snapshot.expect({ target: cell, suffix });
  await resetState(cell);
}

test('z-index focus-visible next to hover', async ({ page, snapshot, setView, ButtonGroupPO }) => {
  for (const theme of themes) {
    await setView({ media: 'md', theme });
    await page.goto('/buttongroup/basic');

    const horizontalCell = page.locator('#horizontal');
    const horizontal = ButtonGroupPO.get(0);

    // Focus-visible on the left button, hover on its right neighbour.
    await expectAdjacentStates(
      snapshot,
      horizontalCell,
      horizontal.getButton(1),
      horizontal.getButton(2),
      'horizontal-focus-left-hover-right'
    );
    // Focus-visible on the right button, hover on its left neighbour.
    await expectAdjacentStates(
      snapshot,
      horizontalCell,
      horizontal.getButton(2),
      horizontal.getButton(1),
      'horizontal-focus-right-hover-left'
    );

    const verticalCell = page.locator('#vertical');
    const vertical = ButtonGroupPO.get(1);

    // Focus-visible above, hover below.
    await expectAdjacentStates(
      snapshot,
      verticalCell,
      vertical.getButton(1),
      vertical.getButton(2),
      'vertical-focus-top-hover-bottom'
    );
    // Focus-visible below, hover above.
    await expectAdjacentStates(
      snapshot,
      verticalCell,
      vertical.getButton(2),
      vertical.getButton(1),
      'vertical-focus-bottom-hover-top'
    );
  }
});

test('z-index disabled next to normal', async ({ page, snapshot, setView, ButtonGroupPO }) => {
  for (const theme of themes) {
    await setView({ media: 'md', theme });
    // The "Middle" button (index 2) is disabled, keeping a normal neighbour on each side.
    await page.goto('/buttongroup/basic?disabled=one');

    const cell = page.locator('#horizontal');
    const group = ButtonGroupPO.get(0);

    // Static: a disabled button between two normal ones.
    await snapshot.expect({ target: cell, suffix: 'disabled-default' });

    // Hover the normal button to the left of the disabled one.
    await group.getButton(1).hover();
    await snapshot.expect({ target: cell, suffix: 'disabled-hover-left' });
    await resetState(cell);

    // Hover the normal button to the right of the disabled one.
    await group.getButton(3).hover();
    await snapshot.expect({ target: cell, suffix: 'disabled-hover-right' });
    await resetState(cell);

    // Focus-visible the normal button to the left of the disabled one.
    await focusVisible(group.getButton(1));
    await snapshot.expect({ target: cell, suffix: 'disabled-focus-left' });
    await resetState(cell);

    // Focus-visible the normal button to the right of the disabled one.
    await focusVisible(group.getButton(3));
    await snapshot.expect({ target: cell, suffix: 'disabled-focus-right' });
    await resetState(cell);
  }
});
