import { expect } from '@playwright/test';
import { test } from '../../test';

test('basic screenshots', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs', theme: 'light' });
  await page.goto('/checkbox/basic');
  for (const id of ['selected', 'unselected'] as const) {
    await snapshot.expect({ target: page.locator(`#${id}`), suffix: id, padding: 5 });
  }

  await setView({ media: 'xs', theme: 'light', rtl: true });
  await page.goto('/checkbox/basic');
  await snapshot.expect({ target: page.locator('#selected'), suffix: 'selected', padding: 5 });
});

test('basic state screenshots', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/checkbox/basic');

  for (const id of ['selected', 'unselected'] as const) {
    await snapshot.expectForStates(page.locator(`#${id}`).getByRole('checkbox'), ['focus'] as const, {
      target: page.locator(`#${id}`),
      suffix: id,
      padding: 5
    });
  }
});

test('basic keyboard interaction @non-legacy', async ({ page, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/checkbox/basic');

  const input = page.locator('#unselected').getByRole('checkbox');
  await input.focus();
  await page.keyboard.press('Space');
  await expect(input).toBeChecked();
  await page.keyboard.press('Space');
  await expect(input).not.toBeChecked();

  const indeterminate = page.locator('#indeterminate').getByRole('checkbox');
  await expect(indeterminate).toHaveJSProperty('indeterminate', true);
  await indeterminate.click();
  await expect(indeterminate).toHaveJSProperty('indeterminate', false);
  await expect(indeterminate.locator('xpath=..')).not.toHaveClass(/df-checkbox-indeterminate/);
});

test('basic axe and a11y snapshot', async ({ page, axe, snapshot, setView }) => {
  const target = page.locator('#basic');
  await setView({ media: 'xs' });
  await page.goto('/checkbox/basic');
  await expect(target.getByRole('checkbox')).toHaveCount(3);
  await axe({ selector: '#basic' });
  await setView({ media: 'xs', theme: 'dark' });
  await axe({ selector: '#basic' });
  await snapshot.expectA11y(target);
});

test('basic label padding is clickable @non-legacy', async ({ page, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/checkbox/basic');

  const input = page.locator('#unselected').getByRole('checkbox');
  const label = page.locator('#unselected label.df-checkbox-content');
  const inputBox = await input.boundingBox();
  const labelBox = await label.boundingBox();
  if (!inputBox || !labelBox) {
    throw new Error('Expected the checkbox input and associated label to be visible.');
  }

  expect(labelBox.x).toBeCloseTo(inputBox.x + inputBox.width);
  await input.focus();
  await expect(input).toBeFocused();
  await page.mouse.click(inputBox.x + inputBox.width + 4, inputBox.y + inputBox.height / 2);
  await expect(input).toBeChecked();
  await expect(input).toBeFocused();
});
