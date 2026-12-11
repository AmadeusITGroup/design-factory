import { expect } from '@playwright/test';
import { test } from '../../test';

test('group screenshots', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'xs', theme });
    await page.goto('/checkbox/group');
    await snapshot.expect({ target: page.locator('#group-component'), padding: 5 });
  }

  await setView({ media: 'xs', theme: 'light', rtl: true });
  await page.goto('/checkbox/group');
  await snapshot.expect({ target: page.locator('#group-component'), padding: 5 });
});

test('group component form integrations synchronize child state in both directions @non-legacy', async ({
  page,
  setView
}) => {
  await setView({ media: 'xs' });
  await page.goto('/checkbox/group');

  const simpleGroup = page.locator('#group-simple').getByRole('group', { name: 'Select your option(s)' });
  const validationGroup = page.locator('#group-validation').getByRole('group', { name: 'Select your option(s)' });
  await expect(simpleGroup).toHaveCount(1);
  await expect(validationGroup).toHaveCount(1);
  await expect(page.locator('#group-simple label.df-label')).toHaveText('Select your option(s)');
  await expect(page.locator('#group-validation label.df-label')).toHaveText('Select your option(s)');
  await expect(simpleGroup).toHaveAttribute('aria-labelledby', /.+/);
  await expect(validationGroup).toHaveAttribute('aria-labelledby', /.+/);
  await expect(validationGroup).toHaveAttribute('aria-describedby', 'group-validation-hint');
  await expect(page.locator('#group-validation .df-form-field-feedback')).toHaveCount(1);
  await expect(page.locator('#group-validation .df-hint')).toHaveText(
    'Select at least 1 option. This is a help message.'
  );

  const selectAll = validationGroup.getByRole('checkbox', { name: 'Options summary' });
  const selectAllCheckbox = validationGroup.locator('.df-checkbox').filter({ hasText: 'Options summary' });
  const options = validationGroup.getByRole('checkbox', { name: /^Option [1-3]$/ });
  await expect(selectAll).toHaveJSProperty('indeterminate', true);
  await expect(selectAllCheckbox).toHaveClass(/df-checkbox-indeterminate/);
  await expect(options).toHaveCount(3);
  await expect(options.nth(1)).not.toBeChecked();

  await options.nth(1).click();
  await expect(options.nth(1)).toBeChecked();
  await expect(selectAll).toBeChecked();
  await expect(selectAll).toHaveJSProperty('indeterminate', false);

  await selectAll.click();
  for (const option of await options.all()) {
    await expect(option).not.toBeChecked();
  }
  await expect(page.locator('#group-validation .df-error')).toHaveText('Error message goes here');
  for (const option of await options.all()) {
    await expect(option).toHaveAttribute('aria-invalid', 'true');
  }
  await expect(validationGroup).toHaveAttribute('aria-describedby', 'group-validation-error group-validation-hint');

  await selectAll.click();
  for (const option of await options.all()) {
    await expect(option).toBeChecked();
    await expect(option).not.toHaveAttribute('aria-invalid', 'true');
  }
  await expect(page.locator('#group-validation .df-error')).toBeHidden();
  await expect(validationGroup).toHaveAttribute('aria-describedby', 'group-validation-hint');
});

test('group axe and a11y snapshot', async ({ page, axe, snapshot, setView }) => {
  const target = page.locator('#group-component');
  await setView({ media: 'xs' });
  await page.goto('/checkbox/group');
  await axe({ selector: '#group-component' });
  await setView({ media: 'xs', theme: 'dark' });
  await axe({ selector: '#group-component' });
  await snapshot.expectA11y(target);
});
