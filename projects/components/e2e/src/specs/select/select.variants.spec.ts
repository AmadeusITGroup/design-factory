import { expect } from '@playwright/test';
import { test } from '../../test';

test('variants screenshots @legacy', async ({ page, snapshot, setView }) => {
  for (const view of [{}, { theme: 'dark' }, { rtl: true, theme: 'light' }] as const) {
    await setView({ media: 'sm', ...view });
    for (const state of ['default', 'disabled', 'readonly', 'invalid']) {
      await page.goto(`/select/variants?state=${state}`);
      await snapshot.expect({ suffix: state });
      if (state === 'invalid') {
        await snapshot.expectForStates(
          page.getByRole('combobox', { name: 'Single selection', exact: true }),
          ['focus'],
          {
            suffix: state
          }
        );
      }
    }
  }
});

test('multiple selection, badges and clearing @legacy', async ({ page, snapshot, setView }) => {
  await setView({ media: 'sm' });
  await page.goto('/select/variants');
  const multiple = page.locator('.select-example').filter({ has: page.locator('#multiple') });
  await multiple.locator('ng-select').click();
  await snapshot.expect({ crop: { target: page.locator('ng-dropdown-panel') }, suffix: 'multiple-opened' });
  await snapshot.expectForStates(page.getByRole('option', { name: 'Lyon', exact: true }), ['hover'], {
    crop: { target: page.locator('ng-dropdown-panel') },
    suffix: 'multiple-option'
  });
  await page.getByRole('option', { name: 'Lyon', exact: true }).click();
  await expect(multiple.locator('.ng-value-label')).toHaveText(['Paris', 'London', 'Lyon']);
  await expect(page.getByRole('option', { name: 'Lyon', exact: true })).toHaveAttribute('aria-selected', 'true');
  await page.getByRole('option', { name: 'London', exact: true }).click();
  await expect(multiple.locator('.ng-value-label')).toHaveText(['Paris', 'Lyon']);
  await multiple.getByRole('combobox').press('Escape');
  await snapshot.expect({ suffix: 'multiple-selected' });
  await snapshot.expectForStates(multiple.locator('.ng-clear-wrapper'), ['hover', 'focus', 'focus:hover', 'active'], {
    suffix: 'clear'
  });
  await multiple.locator('.ng-clear-wrapper').click();
  await expect(multiple.locator('.ng-value-label')).toHaveCount(0);

  const badges = page.locator('.select-example').filter({ has: page.locator('#badges') });
  await badges.getByRole('button', { name: 'Remove Paris' }).click();
  await expect(badges.getByRole('button', { name: 'Remove Paris' })).toHaveCount(0);
  await expect(badges.getByRole('combobox')).toHaveAttribute('aria-expanded', 'false');
  await badges.getByRole('combobox').focus();
  await badges.getByRole('combobox').press('ArrowLeft');
  await expect(badges.getByRole('button', { name: 'Remove London' })).toBeFocused();
  await page.keyboard.press('Delete');
  await expect(badges.getByRole('button', { name: /^Remove / })).toHaveCount(0);
  await snapshot.expect({ suffix: 'cleared' });
});

test('disabled and readonly prevent changes @legacy', async ({ page, setView }) => {
  await setView({ media: 'sm' });
  for (const state of ['disabled', 'readonly']) {
    await page.goto(`/select/variants?state=${state}`);
    for (const input of await page.getByRole('combobox').all()) {
      if (state === 'disabled') {
        await expect(input).toBeDisabled();
      } else {
        await input.focus();
        await input.press('ArrowDown');
        await input.press('Backspace');
      }
      await expect(input).toHaveAttribute('aria-expanded', 'false');
    }
    await expect(page.getByRole('listbox')).toHaveCount(0);
    await expect(page.getByRole('button', { name: /^Remove / })).toHaveCount(0);
    await expect(page.locator('.select-example').last().locator('.badge')).toHaveText(['Paris', 'London']);
  }
});

for (const state of ['default', 'disabled', 'readonly', 'invalid']) {
  test(`${state} axe and aria snapshot @legacy`, async ({ page, snapshot, setView, axe }) => {
    await setView({ media: 'sm' });
    await page.goto(`/select/variants?state=${state}`);
    await snapshot.expectA11y(undefined, { suffix: state });
    for (const theme of ['light', 'dark'] as const) {
      await setView({ theme });
      // ng-select's remove symbols have explicit names; axe cannot infer their visible text.
      await axe({ ignoreIncomplete: ['label-content-name-mismatch'] });
    }
  });
}
