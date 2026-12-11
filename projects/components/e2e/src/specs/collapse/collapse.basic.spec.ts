import { expect } from '@playwright/test';
import { test } from '../../test';

const themes = ['light', 'dark'] as const;
const states = ['hover', 'focus', 'focus:hover'] as const;

test('basic screenshots @legacy', async ({ page, snapshot, setView, CollapsePO }) => {
  const collapse = CollapsePO.get();
  const target = page.locator('#collapse-example');

  for (const theme of themes) {
    await setView({ theme });
    await page.goto('/collapse/basic');
    const panel = await collapse.panel();
    await expect(collapse.toggle).toHaveAttribute('aria-expanded', 'false');

    await snapshot.expect({ target, suffix: 'collapsed' });
    await snapshot.expectForStates(collapse.toggle, [...states], { target, suffix: 'collapsed' });

    await collapse.toggle.click();
    await expect(panel).toBeVisible();
    // move the pointer away so the toggle hover state is not captured
    await page.mouse.move(0, 0);
    await snapshot.expect({ target, suffix: 'expanded' });
    await snapshot.expectForStates(collapse.toggle, [...states], { target, suffix: 'expanded' });

    // the route component is reused across in-app navigations, so restore the initial state
    await collapse.toggle.click();
    await expect(panel).toBeHidden();
  }

  // RTL only mirrors the label/chevron order, so the default states in light theme are enough
  await setView({ theme: 'light', rtl: true });
  await page.goto('/collapse/basic');
  const panel = await collapse.panel();
  await expect(collapse.toggle).toHaveAttribute('aria-expanded', 'false');
  await snapshot.expect({ target, suffix: 'collapsed' });

  await collapse.toggle.click();
  await expect(panel).toBeVisible();
  // move the pointer away so the toggle hover state is not captured
  await page.mouse.move(0, 0);
  await snapshot.expect({ target, suffix: 'expanded' });
});

test('toggles the panel with pointer and keyboard @legacy', async ({ page, CollapsePO }) => {
  await page.goto('/collapse/basic');
  const collapse = CollapsePO.get();
  const panel = await collapse.panel();

  await expect(collapse.toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(panel).toBeHidden();

  await collapse.toggle.click();
  await expect(collapse.toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(collapse.toggle).toHaveAccessibleName('Collapse');
  await expect(panel).toBeVisible();

  await collapse.toggle.press('Enter');
  await expect(collapse.toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(collapse.toggle).toHaveAccessibleName('Expand');
  await expect(panel).toBeHidden();

  await collapse.toggle.press('Space');
  await expect(collapse.toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(panel).toBeVisible();
});

test('basic axe and a11y snapshot @legacy', async ({ page, axe, snapshot, setView, CollapsePO }) => {
  const collapse = CollapsePO.get();
  const target = page.locator('#collapse-example');

  await page.goto('/collapse/basic');
  const panel = await collapse.panel();
  await expect(collapse.toggle).toHaveAttribute('aria-expanded', 'false');
  await axe();
  await setView({ theme: 'dark' });
  await axe();
  await snapshot.expectA11y(target, { suffix: 'collapsed' });

  await collapse.toggle.click();
  await expect(panel).toBeVisible();
  await axe();
  await setView({ theme: 'light' });
  await axe();
  await snapshot.expectA11y(target, { suffix: 'expanded' });
});
