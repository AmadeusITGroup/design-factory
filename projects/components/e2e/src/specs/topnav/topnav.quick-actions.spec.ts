import { expect } from '@playwright/test';
import { test } from '../../test';

test('quick action search works inline and in the drawer @non-legacy', async ({ page, setView, TopnavPO }) => {
  await page.goto('/topnav/quick-actions');
  const topnav = TopnavPO.get();
  const search = topnav.search;

  await setView({ media: 'lg' });
  await search.fill('Desktop search');
  await expect(search).toHaveValue('Desktop search');

  await setView({ media: 'md' });
  await expect(search).toBeHidden();
  await topnav.quickActionsToggle.click();
  await expect(search).toBeVisible();
  await search.fill('Drawer search');
  await expect(search).toHaveValue('Drawer search');
});

test('quick action popover interactions @non-legacy', async ({ page, setView, TopnavPO }) => {
  await page.goto('/topnav/quick-actions');
  const topnav = TopnavPO.get();
  await setView({ media: 'lg' });
  const support = topnav.quickActionButton.first();
  const popover = page.getByRole('dialog');
  await support.click();
  await expect(popover).toBeVisible();
  await expect(support).toHaveAttribute('aria-expanded', 'true');
  await popover.getByRole('button', { name: 'Contact support' }).click();
  await expect(popover).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(popover).toBeHidden();
  await expect(support).toBeFocused();
  await support.click();
  await support.click();
  await expect(popover).toBeHidden();
  await support.click();
  await page.locator('main').click();
  await expect(popover).toBeHidden();
  await topnav.quickActionButton.last().click();
  await expect(popover).toBeHidden();
  await support.click();
  await setView({ media: 'md' });
  await expect(popover).toBeHidden();
});

test(`quick actions desktop @non-legacy`, async ({ page, snapshot, setView }) => {
  await page.goto('/topnav/quick-actions');
  for (const rtl of [false, true] as const) {
    for (const media of ['md', 'lg'] as const) {
      await setView({ rtl, media, height: 150 });
      await snapshot.expect();
    }
  }
  for (const media of ['md', 'lg'] as const) {
    await setView({ rtl: false, theme: 'dark', media, height: 150 });
    await snapshot.expect();
  }
});

test(`quick actions axe and a11y snapshot @non-legacy`, async ({ page, axe, snapshot, setView, TopnavPO }) => {
  await page.goto('/topnav/quick-actions');
  await setView({ media: 'lg' });
  await snapshot.expectA11y(undefined, { suffix: 'lg' });
  await axe();

  await setView({ media: 'md' });
  await TopnavPO.get().quickActionsToggle.click();
  await axe();
  await snapshot.expectA11y(undefined, { suffix: 'md-drawer-opened' });
});

test(`quick action button states @non-legacy`, async ({ page, snapshot, setView, TopnavPO }) => {
  await page.goto('/topnav/quick-actions?removeSearch=true&removeThemePicker=true');
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'lg', theme, height: 150 });
    const topnav = TopnavPO.get();
    await snapshot.expectForStates(topnav.quickActionButton.first(), ['focus', 'hover', 'active', 'focus:hover'], {
      suffix: 'neutral',
      target: topnav.quickActionsContainer,
      padding: 10
    });
    await snapshot.expectForStates(topnav.quickActionButton.last(), ['focus', 'hover', 'active', 'focus:hover'], {
      suffix: 'primary',
      target: topnav.quickActionsContainer,
      padding: 10
    });
  }
});

for (const theme of ['light', 'dark'] as const) {
  test(`quick actions drawer theme picker ${theme} @non-legacy`, async ({ page, snapshot, setView, TopnavPO }) => {
    await page.goto('/topnav/quick-actions');
    await setView({ media: 'md', theme, height: 500 });
    const topnav = TopnavPO.get();
    await topnav.quickActionsToggle.click();
    const themePicker = topnav.themePickerToggle;
    const themeOption = topnav.themePickerOptions.first();

    await expect(themePicker).toBeVisible();
    await snapshot.expect({ suffix: 'drawer-theme-picker', fullViewport: true });

    await themePicker.click();
    await expect(themePicker).toHaveAttribute('aria-expanded', 'true');
    await expect(themeOption).toBeVisible();
    await snapshot.expect({ suffix: 'drawer-theme-picker-opened', fullViewport: true });

    await themePicker.click();
    await expect(themeOption).toBeHidden();
    await page.mouse.move(0, 0);
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await expect(themePicker).toBeFocused();
    await expect(themePicker.and(page.locator(':focus-visible'))).toBeVisible();
    await snapshot.expect({ suffix: 'drawer-theme-picker-focus', fullViewport: true });
  });

  test(`quick actions drawer ${theme} @non-legacy`, async ({ page, snapshot, setView, TopnavPO }) => {
    await page.goto('/topnav/quick-actions');
    await setView({ media: 'md', theme, height: 400 });
    await TopnavPO.get().quickActionsToggle.click();
    await snapshot.expect({ suffix: 'quick-actions-drawer-opened' });
  });
}

test(`quick actions keeps the topnav usable above the drawer backdrop @non-legacy`, async ({
  page,
  setView,
  TopnavPO
}) => {
  await page.goto('/topnav/quick-actions');
  await setView({ media: 'md' });
  const toggle = TopnavPO.get().quickActionsToggle;
  const drawer = page.locator('.df-topnav-quick-actions-drawer');

  await toggle.click();
  await expect(drawer).toBeVisible();
  // the topnav is not inert: its toggle can be focused and used with the keyboard
  await toggle.focus();
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(drawer).toBeHidden();

  await toggle.click();
  await expect(drawer).toBeVisible();
  // the click reaches the toggle instead of falling through to the backdrop
  await toggle.click();
  await expect(drawer).toBeHidden();
});
