import { expect } from '@playwright/test';
import { test } from '../../test';

test('group Signal Forms integration synchronizes child state in both directions @non-legacy', async ({
  page,
  setView
}) => {
  await setView({ media: 'xs' });
  await page.goto('/checkbox/group/signal');

  const validationGroup = page.locator('#group-validation').getByRole('group', { name: 'Select your option(s)' });
  const selectAll = validationGroup.getByRole('checkbox', { name: 'Options summary' });
  const options = validationGroup.getByRole('checkbox', { name: /^Option [1-3]$/ });
  await expect(validationGroup).toHaveCount(1);
  await expect(options).toHaveCount(3);
  await expect(selectAll).toHaveJSProperty('indeterminate', true);
  await expect(options.nth(1)).not.toBeChecked();

  await options.nth(1).click();
  await expect(options.nth(1)).toBeChecked();
  await expect(selectAll).toBeChecked();
  await expect(selectAll).toHaveJSProperty('indeterminate', false);

  await selectAll.click();
  for (const option of await options.all()) {
    await expect(option).not.toBeChecked();
  }

  await selectAll.click();
  for (const option of await options.all()) {
    await expect(option).toBeChecked();
  }
});

test('group Signal Forms simple form-field options @non-legacy', async ({ page, axe, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/checkbox/group/signal');

  const target = page.locator('#group-simple');
  const group = target.getByRole('group', { name: 'Select your option(s)' });
  await expect(target.locator('.df-form-field')).toHaveCount(1);
  await expect(group).toHaveCount(1);
  await expect(group.getByRole('checkbox', { name: /^Option [1-3]$/ })).toHaveCount(3);
  await expect(target.locator('label.df-label')).toHaveText('Select your option(s)');
  await expect(group).toHaveAttribute('aria-labelledby', /.+/);
  await snapshot.expect({ target, padding: 5 });
  await axe({ selector: '#group-simple' });
  await snapshot.expectA11y(target);
});
