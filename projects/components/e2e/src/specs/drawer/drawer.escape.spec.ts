import { expect, type Page } from '@playwright/test';
import type { DrawerPO as DrawerPageObject } from '@design-factory/page-objects';
import { test } from '../../test';

type DrawerConfiguration = 'inline' | 'overlay';

const openDrawer = async (page: Page, drawer: DrawerPageObject, configuration: DrawerConfiguration) => {
  await page.goto(`/drawer/escape?configuration=${configuration}`);
  await page.getByRole('button', { name: 'Open drawer', exact: true }).click();
  await drawer.waitUntilOpen();
  return drawer;
};

test.beforeEach(async ({ setView }) => {
  await setView({ media: 'sm', height: 600 });
});

for (const configuration of ['overlay', 'inline'] as const) {
  test(`Escape closes the tooltip before the ${configuration} drawer @non-legacy`, async ({
    page,
    DrawerPO,
    TooltipPO
  }) => {
    const drawer = await openDrawer(page, DrawerPO.get(), configuration);
    const tooltip = TooltipPO.get().tooltip;
    const tooltipTrigger = drawer.drawer.getByRole('button', { name: 'Show tooltip', exact: true });

    await tooltipTrigger.focus();
    await tooltipTrigger.hover();
    await expect(tooltip).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(tooltip).toBeHidden();
    await expect(drawer.drawer).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(drawer.drawer).toBeHidden();
  });

  test(`Escape closes the dropdown before the ${configuration} drawer @non-legacy`, async ({
    page,
    DrawerPO,
    DropdownPO
  }) => {
    const drawer = await openDrawer(page, DrawerPO.get(), configuration);
    const dropdown = DropdownPO.get();

    await dropdown.button.click();
    await expect(dropdown.menu).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dropdown.menu).toBeHidden();
    await expect(dropdown.button).toBeFocused();
    await expect(drawer.drawer).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(drawer.drawer).toBeHidden();
  });

  test(`Escape closes the modal before the ${configuration} drawer @non-legacy`, async ({
    page,
    DrawerPO,
    ModalPO
  }) => {
    const drawer = await openDrawer(page, DrawerPO.get(), configuration);
    await drawer.drawer.getByRole('button', { name: 'Open modal', exact: true }).click();

    const modal = ModalPO.get();
    await modal.waitUntilOpen();

    await page.keyboard.press('Escape');
    await expect(modal.locatorRoot).toBeHidden();
    await expect(drawer.drawer).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(drawer.drawer).toBeHidden();
  });
}

test('Escape does not close an inline drawer when focus is outside @non-legacy', async ({ page, DrawerPO }) => {
  const drawer = await openDrawer(page, DrawerPO.get(), 'inline');

  await page.getByRole('button', { name: 'Outside button', exact: true }).click();
  await page.keyboard.press('Escape');

  await expect(drawer.drawer).toBeVisible();
});

test('Escape closes the page tooltip before the focused inline drawer @non-legacy', async ({
  page,
  DrawerPO,
  TooltipPO
}) => {
  const drawer = await openDrawer(page, DrawerPO.get(), 'inline');
  const pageTooltipTrigger = page.getByRole('button', { name: 'Page tooltip', exact: true });
  const tooltip = TooltipPO.get().tooltip;

  await pageTooltipTrigger.hover();
  await expect(tooltip).toBeVisible();

  await drawer.drawer.getByRole('button', { name: 'Open modal', exact: true }).focus();
  await expect(tooltip).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(tooltip).toBeHidden();
  await expect(drawer.drawer).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(drawer.drawer).toBeHidden();
});

test('Escape closes an inline drawer inside a modal before the modal @non-legacy', async ({
  page,
  DrawerPO,
  ModalPO
}) => {
  const drawer = await openDrawer(page, DrawerPO.get(), 'overlay');
  await drawer.drawer.getByRole('button', { name: 'Open modal', exact: true }).click();

  const modal = ModalPO.get();
  await modal.waitUntilOpen();
  // The native modal escapes its inert ancestor, but Playwright's click check still sees that ancestor.
  await page.keyboard.press('Tab');
  await expect(modal.locatorRoot.getByRole('button', { name: 'Open inline drawer in modal' })).toBeFocused();
  await page.keyboard.press('Enter');
  const inlineDrawer = modal.locatorRoot.getByRole('complementary');
  await expect(inlineDrawer).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(inlineDrawer.getByRole('button', { name: 'Inside inline drawer' })).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(inlineDrawer).toBeHidden();
  await expect(modal.locatorRoot).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(modal.locatorRoot).toBeHidden();
  await expect(drawer.drawer).toBeVisible();
});

test('Escape closes a page tooltip before an outside input clears itself @non-legacy', async ({ page, TooltipPO }) => {
  await page.goto('/drawer/escape');
  const input = page.getByRole('textbox', { name: 'Escape value' });
  await input.fill('preserve this value');

  await page.getByRole('button', { name: 'Page tooltip', exact: true }).hover();
  const tooltip = TooltipPO.get().tooltip;
  await expect(tooltip).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(tooltip).toBeHidden();
  await expect(input).toHaveValue('preserve this value');

  await page.keyboard.press('Escape');
  await expect(input).toHaveValue('');
});
