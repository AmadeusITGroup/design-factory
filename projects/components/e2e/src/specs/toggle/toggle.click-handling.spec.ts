import { expect } from '@playwright/test';
import { test } from '../../test';

test('click handling toggles from the label, the content and the switch @legacy', async ({ page }) => {
  await page.goto('/toggle/click-handling');

  const input = page.locator('#click-handling-input');
  const label = page.locator('#click-handling-label');
  const content = page.locator('#click-handling-content');

  await expect(input).not.toBeChecked();

  // using { position: { x: 5, y: 5 } because in legacy example the label wraps the whole component so we are pointing at the top left
  await label.click({ position: { x: 5, y: 5 } });
  await expect(input).toBeChecked();

  await content.click();
  await expect(input).not.toBeChecked();

  await input.click();
  await expect(input).toBeChecked();
});

test('click handling does not toggle a disabled toggle @legacy', async ({ page, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/toggle/click-handling?disabled=1');

  const input = page.locator('#click-handling-input');
  const label = page.locator('#click-handling-label');
  const content = page.locator('#click-handling-content');

  await expect(input).not.toBeChecked();

  // `force` because Playwright refuses to click a label bound to a disabled control - the legacy
  // content span is nested inside that label, so it counts as one too.
  await label.click({ position: { x: 5, y: 5 }, force: true });
  await expect(input).not.toBeChecked();

  await content.click({ force: true });
  await expect(input).not.toBeChecked();

  await input.click({ force: true });
  await expect(input).not.toBeChecked();
});

test('click handling toggles from the content and the switch, but not from the label @non-legacy', async ({
  page,
  setView
}) => {
  await setView({ media: 'xs' });
  await page.goto('/toggle/click-handling');

  const input = page.locator('#click-handling-input');
  const label = page.locator('#click-handling-label');
  const content = page.locator('#click-handling .df-toggle-content');

  await expect(input).not.toBeChecked();

  // `<df-label>` associates through `aria-labelledby`, not `for`, so it is not a native click target.
  await label.click();
  await expect(input).not.toBeChecked();

  await content.click();
  await expect(input).toBeChecked();

  await input.click();
  await expect(input).not.toBeChecked();
});

test('click handling does not toggle a disabled toggle @non-legacy', async ({ page, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/toggle/click-handling?disabled=1');

  const input = page.locator('#click-handling-input');
  const label = page.locator('#click-handling-label');
  const content = page.locator('#click-handling .df-toggle-content');

  await expect(input).not.toBeChecked();

  await label.click();
  await expect(input).not.toBeChecked();

  await content.click();
  await expect(input).not.toBeChecked();

  await input.click({ force: true });
  await expect(input).not.toBeChecked();
});
