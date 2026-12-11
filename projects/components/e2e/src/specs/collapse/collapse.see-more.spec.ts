import { expect } from '@playwright/test';
import { test } from '../../test';

// The toggle uses the same `.df-collapse` styles as the basic example, which already covers
// themes and interaction states; this spec only checks the "see more" layout.
test('see more screenshots @legacy', async ({ page, snapshot, CollapsePO }) => {
  const collapse = CollapsePO.get();
  const target = page.locator('#collapse-example');

  await page.goto('/collapse/see-more');
  const panel = await collapse.panel();
  await expect(collapse.toggle).toHaveAttribute('aria-expanded', 'false');
  await snapshot.expect({ target, suffix: 'collapsed' });

  await collapse.toggle.click();
  await expect(panel).toBeVisible();
  // move the pointer away so the toggle hover state is not captured
  await page.mouse.move(0, 0);
  await snapshot.expect({ target, suffix: 'expanded' });
});

test('see more toggles the label and panel @legacy', async ({ page, CollapsePO }) => {
  await page.goto('/collapse/see-more');
  const collapse = CollapsePO.get();
  const panel = await collapse.panel();

  await expect(collapse.toggle).toHaveAccessibleName('Show more');
  await expect(panel).toBeHidden();

  await collapse.toggle.click();
  await expect(collapse.toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(collapse.toggle).toHaveAccessibleName('Show less');
  await expect(panel).toBeVisible();
});

test('see more axe and a11y snapshot @legacy', async ({ page, axe, snapshot, CollapsePO }) => {
  const collapse = CollapsePO.get();
  const target = page.locator('#collapse-example');

  await page.goto('/collapse/see-more');
  const panel = await collapse.panel();
  await expect(collapse.toggle).toHaveAttribute('aria-expanded', 'false');
  await axe();
  await snapshot.expectA11y(target, { suffix: 'collapsed' });

  await collapse.toggle.click();
  await expect(panel).toBeVisible();
  await axe();
  await snapshot.expectA11y(target, { suffix: 'expanded' });
});
