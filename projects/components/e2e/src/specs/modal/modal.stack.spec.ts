import { type Locator, type Page, expect } from '@playwright/test';
import type { ModalPO } from '@design-factory/page-objects';
import { test } from '../../test';

type ModalCollection = {
  get(index?: number): ModalPO;
};

async function expectOverlayBeyondSurface(page: Page, overlay: Locator, surface: Locator): Promise<void> {
  await expect(overlay).toBeVisible();

  const overlayBox = await overlay.boundingBox();
  const surfaceBox = await surface.boundingBox();
  const viewport = page.viewportSize();
  if (!overlayBox || !surfaceBox || !viewport) {
    throw new Error('Expected overlay, modal surface and viewport bounds');
  }

  const overlayBottom = overlayBox.y + overlayBox.height;
  const surfaceBottom = surfaceBox.y + surfaceBox.height;
  expect(overlayBottom).toBeGreaterThan(surfaceBottom);
  expect(overlayBottom).toBeLessThanOrEqual(viewport.height);

  const point = {
    x: overlayBox.x + overlayBox.width / 2,
    y: (surfaceBottom + overlayBottom) / 2
  };
  expect(point.y).toBeLessThan(viewport.height);
  expect(
    await overlay.evaluate(
      (element, hitPoint) => element.contains(element.ownerDocument.elementFromPoint(hitPoint.x, hitPoint.y)),
      point
    )
  ).toBe(true);
}

const openStack = async (page: Page, modals: ModalCollection) => {
  const pageTrigger = page.getByRole('button', { name: 'Open first modal' });
  await pageTrigger.click();

  const parent = modals.get(0);
  await parent.waitUntilOpen();

  const childTrigger = parent.visualRoot.getByRole('button', { name: 'Open second modal' });
  await childTrigger.click();

  const child = modals.get(1);
  await child.waitUntilOpen();

  return { child, childTrigger, pageTrigger, parent };
};

test.beforeEach(async ({ page, setView }) => {
  await setView({ media: 'sm', height: 400 });
  await page.goto('/modal/stack');
});

test('stack', async ({ page, snapshot, blurActiveElement, axe, legacy, DropdownPO, ModalPO, TooltipPO }) => {
  const { child } = await openStack(page, ModalPO);
  // ng-bootstrap traps focus in the top modal but leaves focusable descendants under aria-hidden.
  await axe(legacy ? { ignoreIncomplete: ['aria-hidden-focus'] } : undefined);
  await blurActiveElement();
  await snapshot.expect({ fullViewport: true });

  const dropdown = DropdownPO.get();
  await dropdown.open();

  await child.visualRoot.getByRole('button', { name: 'Show tooltip' }).hover();
  await expect(TooltipPO.get().tooltip).toBeVisible();
  await snapshot.expect({ fullViewport: true, suffix: 'overlays' });
});

test('opens the child modal above the parent', async ({ page, ModalPO }) => {
  const { child, parent } = await openStack(page, ModalPO);

  await expect(parent.locatorRoot).toBeVisible();
  await expect(child.locatorRoot).toBeVisible();
  await expect(child.closeButton).toBeFocused();
});

test('closing the child restores focus inside the parent', async ({ page, ModalPO }) => {
  const { child, childTrigger, pageTrigger, parent } = await openStack(page, ModalPO);

  await child.visualRoot.getByRole('button', { name: 'Back to first modal' }).click();
  await expect(child.locatorRoot).toBeHidden();
  await expect(parent.locatorRoot).toBeVisible();
  await expect(childTrigger).toBeFocused();

  await parent.visualRoot.getByRole('button', { name: 'Close first modal', exact: true }).click();
  await expect(parent.locatorRoot).toBeHidden();
  await expect(pageTrigger).toBeFocused();
});

for (const overlay of ['popover', 'dropdown'] as const) {
  test(`${overlay} is not clipped by the stacked modal`, async ({
    page,
    snapshot,
    blurActiveElement,
    DropdownPO,
    ModalPO,
    PopoverPO
  }) => {
    const { child } = await openStack(page, ModalPO);
    let element: Locator;

    if (overlay === 'popover') {
      await child.visualRoot.getByRole('button', { name: 'Open popover' }).click();
      element = PopoverPO.get().popover;
    } else {
      const dropdown = DropdownPO.get();
      await dropdown.open();
      element = dropdown.menu;
    }

    await expectOverlayBeyondSurface(page, element, child.visualRoot);
    if (overlay === 'popover') {
      await blurActiveElement();
    }
    await expect(element).toBeVisible();
    await snapshot.expect({ fullViewport: true, suffix: overlay });
  });
}

test('Escape closes stacked modals in reverse order', async ({ page, ModalPO }) => {
  const { child, childTrigger, pageTrigger, parent } = await openStack(page, ModalPO);

  await page.keyboard.press('Escape');
  await expect(child.locatorRoot).toBeHidden();
  await expect(parent.locatorRoot).toBeVisible();
  await expect(childTrigger).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(parent.locatorRoot).toBeHidden();
  await expect(pageTrigger).toBeFocused();
});

test('backdrop click closes only the child modal, surface click does not', async ({ page, ModalPO }) => {
  const { child, childTrigger, parent } = await openStack(page, ModalPO);

  const surfaceBox = await child.visualRoot.boundingBox();
  if (!surfaceBox) {
    throw new Error('Expected child modal surface bounds');
  }

  await page.mouse.click(surfaceBox.x + 12, surfaceBox.y + 12);
  await expect(child.locatorRoot).toBeVisible();

  await page.mouse.click(1, 1);
  await expect(child.locatorRoot).toBeHidden();
  await expect(parent.locatorRoot).toBeVisible();
  await expect(childTrigger).toBeFocused();
});

test('Escape closes the tooltip first, then only the top modal', async ({ page, ModalPO, TooltipPO }) => {
  const { child, parent } = await openStack(page, ModalPO);
  const tooltip = TooltipPO.get().tooltip;

  await child.visualRoot.getByRole('button', { name: 'Show tooltip' }).hover();
  await expect(tooltip).toBeVisible();
  await page.keyboard.press('Escape');

  await expect(tooltip).toBeHidden();
  await expect(parent.locatorRoot).toBeVisible();
  await expect(child.locatorRoot).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(child.locatorRoot).toBeHidden();
  await expect(parent.locatorRoot).toBeVisible();
});

test('dropdown items remain interactive above stacked modals', async ({ page, DropdownPO, ModalPO }) => {
  const { child, parent } = await openStack(page, ModalPO);
  const dropdown = DropdownPO.get();

  await dropdown.open();
  await dropdown.menu.getByRole('option', { name: 'First option' }).click();

  await expect(dropdown.menu).toBeHidden();
  await expect(parent.locatorRoot).toBeVisible();
  await expect(child.locatorRoot).toBeVisible();
});

test('Escape closes the dropdown first, then only the top modal', async ({ page, DropdownPO, ModalPO }) => {
  const { child, parent } = await openStack(page, ModalPO);
  const dropdown = DropdownPO.get();

  await dropdown.open();
  await page.keyboard.press('Escape');

  await expect(dropdown.menu).toBeHidden();
  await expect(dropdown.button).toBeFocused();
  await expect(parent.locatorRoot).toBeVisible();
  await expect(child.locatorRoot).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(child.locatorRoot).toBeHidden();
  await expect(parent.locatorRoot).toBeVisible();
});
