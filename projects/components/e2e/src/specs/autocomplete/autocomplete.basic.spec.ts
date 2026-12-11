import { expect } from '@playwright/test';
import { test } from '../../test';

test('basic screenshots @legacy', async ({ page, snapshot, setView }) => {
  for (const view of [{}, { theme: 'dark' }, { rtl: true, theme: 'light' }] as const) {
    await setView({ media: 'xs', ...view });
    await page.goto('/autocomplete/basic');
    const input = page.getByRole('combobox', { name: 'Cities' });
    await snapshot.expect();
    await snapshot.expectForStates(input, ['focus'], { suffix: 'closed' });
    await input.fill('Lo');
    await expect(page.getByRole('option')).toHaveText(['London']);
    await snapshot.expect({ crop: { target: page.locator('ng-dropdown-panel') }, suffix: 'filtered' });
    await snapshot.expectForStates(page.getByRole('option', { name: 'London', exact: true }), ['hover'], {
      crop: { target: page.locator('ng-dropdown-panel') },
      suffix: 'option'
    });
    await page.getByRole('option', { name: 'London', exact: true }).click();
    await snapshot.expect({ suffix: 'selected' });
    await page.locator('.ng-clear-wrapper').click();
    await input.fill('no matching city');
    await expect(page.getByRole('listbox').getByText('No items found', { exact: true })).toBeVisible();
    await snapshot.expect({ crop: { target: page.locator('ng-dropdown-panel') }, suffix: 'no-results' });
  }
});

test('filter, select and clear with mouse and keyboard @legacy', async ({ page, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/autocomplete/basic');
  const input = page.getByRole('combobox', { name: 'Cities' });
  await expect(input).toBeEditable();
  await input.fill('lo');
  await expect(page.getByRole('option')).toHaveText(['London']);
  await page.getByRole('option', { name: 'London', exact: true }).click();
  await expect(page.locator('.ng-value-label')).toHaveText('London');
  await expect(input).toHaveAttribute('aria-expanded', 'false');
  await expect(input).toBeFocused();
  await page.locator('.ng-clear-wrapper').click();
  await expect(page.locator('.ng-value-label')).toHaveCount(0);
  await input.fill('ly');
  await expect(page.getByRole('option')).toHaveText(['Lyon']);
  await input.press('Enter');
  await expect(page.locator('.ng-value-label')).toHaveText('Lyon');
  await input.press('ArrowDown');
  await input.press('Escape');
  await expect(input).toHaveAttribute('aria-expanded', 'false');
  await expect(input).toBeFocused();
  await input.press('Tab');
  await expect(input).not.toBeFocused();
});

test('axe and aria snapshots @legacy', async ({ page, snapshot, setView, axe }) => {
  await setView({ media: 'xs' });
  await page.goto('/autocomplete/basic');
  await snapshot.expectA11y(undefined, { suffix: 'closed' });
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme });
    // The transparent search input overlaps the placeholder and selected value.
    await axe({ ignoreIncomplete: ['color-contrast'] });
    await page.getByRole('combobox').fill('lo');
    await axe({ ignoreIncomplete: ['color-contrast'] });
    if (theme === 'light') {
      await snapshot.expectA11y(undefined, { suffix: 'filtered' });
    }
    await page.getByRole('combobox').press('Escape');
  }
});
