import { expect } from '@playwright/test';
import { test } from '../../test';

test('basic screenshots @legacy', async ({ page, snapshot, setView }) => {
  for (const view of [{}, { theme: 'dark' }, { rtl: true, theme: 'light' }] as const) {
    await setView({ media: 'xs', ...view });
    await page.goto('/select/basic');
    const input = page.getByRole('combobox', { name: 'Cities' });
    await snapshot.expect();
    await snapshot.expectForStates(input, ['focus'], { suffix: 'closed' });
    await page.locator('ng-select').click();
    await expect(input).toHaveAttribute('aria-expanded', 'true');
    await snapshot.expect({ crop: { target: page.locator('ng-dropdown-panel') }, suffix: 'opened' });
    await snapshot.expectForStates(page.getByRole('option', { name: 'London', exact: true }), ['hover'], {
      crop: { target: page.locator('ng-dropdown-panel') },
      suffix: 'option'
    });
    await page.getByRole('option', { name: 'London', exact: true }).click();
    await expect(input).toHaveAttribute('aria-expanded', 'false');
    await snapshot.expect({ suffix: 'selected' });
  }
});

test('mouse and keyboard selection @legacy', async ({ page, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/select/basic');
  const input = page.getByRole('combobox', { name: 'Cities' });
  await expect(input).toHaveAttribute('readonly');
  await page.locator('ng-select').click();
  await page.getByRole('option', { name: 'Berlin', exact: true }).click();
  await expect(page.locator('.ng-value-label')).toHaveCount(0);
  await expect(input).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('option', { name: 'London', exact: true }).click();
  await expect(page.locator('.ng-value-label')).toHaveText('London');
  await expect(input).toBeFocused();
  await page.mouse.move(0, 0);
  await input.press('ArrowDown');
  await expect(input).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('option', { name: 'London', exact: true })).toBeVisible();
  await input.press('ArrowDown');
  await input.press('Enter');
  await expect(page.locator('.ng-value-label')).toHaveText('Lyon');
  await expect(input).toHaveAttribute('aria-expanded', 'false');
  await input.press('ArrowDown');
  await input.press('Escape');
  await expect(input).toHaveAttribute('aria-expanded', 'false');
  await expect(input).toBeFocused();
  await input.press('Tab');
  await expect(input).not.toBeFocused();
});

test('axe and aria snapshots @legacy', async ({ page, snapshot, setView, axe }) => {
  await setView({ media: 'xs' });
  await page.goto('/select/basic');
  await snapshot.expectA11y(undefined, { suffix: 'closed' });
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme });
    await axe();
    await page.locator('ng-select').click();
    await axe();
    if (theme === 'light') {
      await snapshot.expectA11y(undefined, { suffix: 'opened' });
    }
    await page.getByRole('combobox').press('Escape');
  }
});
