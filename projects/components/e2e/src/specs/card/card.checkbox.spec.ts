import { expect } from '@playwright/test';
import { test } from '../../test';

test('checkbox card screenshots and focused state in both themes @non-legacy', async ({
  page,
  resetPage,
  snapshot,
  setView
}) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme });
    await page.goto('/card/checkbox');
    await resetPage();
    await expect(page.getByTestId('checkbox-selected').getByRole('checkbox')).toBeChecked();
    await expect(page.getByTestId('checkbox-hidden').getByRole('checkbox')).not.toBeChecked();
    await snapshot.expect({ target: page.locator('#card-checkbox') });

    const selected = page.getByTestId('checkbox-selected');
    await snapshot.expectForStates(selected.getByRole('checkbox'), ['hover', 'focus', 'focus:hover'], {
      target: selected,
      padding: 16
    });
    await page.getByTestId('checkbox-hidden').click();
    await snapshot.expect({ target: page.locator('#card-checkbox'), suffix: 'alternate-selection' });
    const disabled = page.getByTestId('checkbox-disabled');
    await snapshot.expectForStates(disabled, ['hover'], {
      target: disabled,
      suffix: 'disabled',
      padding: 16
    });
  }
});

test('checkbox card alternate selection in light RTL @non-legacy', async ({ page, snapshot, setView }) => {
  await setView({ theme: 'light', rtl: true });
  await page.goto('/card/checkbox');
  await page.getByTestId('checkbox-hidden').click();
  await expect(page.getByTestId('checkbox-hidden').getByRole('checkbox')).toBeChecked();
  await snapshot.expect({ target: page.locator('#card-checkbox'), suffix: 'alternate-selection' });
});

test('checkbox input uses projected card header and caption @non-legacy', async ({ page }) => {
  await page.goto('/card/checkbox');
  const card = page.getByTestId('checkbox-selected');
  const ids = await card
    .locator('df-card-header, df-card-body')
    .evaluateAll((elements) => elements.map((element) => element.id));
  await expect(card.getByRole('checkbox')).toHaveAttribute('aria-labelledby', ids[0]);
  await expect(card.getByRole('checkbox')).toHaveAttribute('aria-describedby', ids.slice(1).join(' '));
});

test('checkbox cards toggle independently and disabled cards stay unchanged @non-legacy', async ({ page }) => {
  await page.goto('/card/checkbox');

  const analytics = page.getByTestId('checkbox-selected').getByRole('checkbox');
  const backups = page.getByTestId('checkbox-hidden').getByRole('checkbox');
  const exports = page.getByTestId('checkbox-disabled').getByRole('checkbox');
  await expect(analytics).toBeChecked();
  await expect(backups).not.toBeChecked();
  await expect(exports).toBeDisabled();

  await page.getByTestId('checkbox-hidden').click();
  await expect(backups).toBeChecked();
  await expect(analytics).toBeChecked();
  await expect(page.locator('#selected-features')).toHaveText('Analytics: true; Backups: true');
  await backups.focus();
  await expect(backups).toBeFocused();
  await page.keyboard.press('Space');
  await expect(backups).not.toBeChecked();
  await analytics.focus();
  await page.keyboard.press('Space');
  await expect(analytics).not.toBeChecked();
  await expect(exports).not.toBeChecked();
});

test('hidden checkbox indicator retains an accessible native input @non-legacy', async ({ page }) => {
  await page.goto('/card/checkbox');

  const card = page.getByTestId('checkbox-hidden');
  const input = card.locator('input[type="checkbox"]');
  await expect(input).toHaveCount(1);
  await expect(card.getByRole('checkbox')).toHaveCount(1);
  await expect(input).toHaveCSS('opacity', '0');
  await input.focus();
  await expect(input).toBeFocused();
});

test('invalid checkbox card keeps validation and error feedback without custom borders @non-legacy', async ({
  page,
  axe
}) => {
  await page.goto('/card/checkbox');

  const card = page.getByTestId('checkbox-invalid');
  const input = card.getByRole('checkbox');
  const normalCard = page.getByTestId('checkbox-selected');
  await normalCard.click();
  await expect(normalCard.getByRole('checkbox')).not.toBeChecked();
  const normalCardBorder = await normalCard
    .locator('df-card')
    .evaluate((element) => getComputedStyle(element).borderTopColor);
  const normalInputBorder = await normalCard
    .getByRole('checkbox')
    .evaluate((element) => getComputedStyle(element).borderTopColor);
  await expect(input).toHaveAttribute('aria-invalid', 'true');
  await expect(input).toHaveAttribute('aria-describedby', 'required-checkbox-error');
  await expect(page.locator('#required-checkbox-error')).toHaveText('Accept the terms.');
  await expect(card.locator('df-card')).toHaveCSS('border-top-color', normalCardBorder);
  await expect(input).toHaveCSS('border-top-color', normalInputBorder);
  await axe({ selector: '.df-form-field:has([data-testid="checkbox-invalid"])' });

  await card.click();
  await expect(input).toBeChecked();
  await expect(input).not.toHaveAttribute('aria-invalid');
  await expect(input).not.toHaveAttribute('aria-describedby');
  await expect(page.locator('#required-checkbox-error')).toHaveCount(0);
});

test('invalid checkbox group retains associated feedback for visible and hidden indicators @non-legacy', async ({
  page,
  axe
}) => {
  await page.goto('/card/checkbox');

  const group = page.getByTestId('checkbox-group-invalid');
  const inputs = group.getByRole('checkbox');
  const cards = group.locator('df-card-checkbox');
  const normalCardBorder = await page
    .getByTestId('checkbox-selected')
    .locator('df-card')
    .evaluate((element) => getComputedStyle(element).borderTopColor);
  await expect(group).toHaveAttribute('aria-invalid', 'true');
  await expect(group).toHaveAttribute('aria-describedby', 'required-extras-error');
  for (const input of await inputs.all()) {
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveAttribute('aria-describedby', 'required-extras-error');
  }
  for (const card of await cards.all()) {
    await expect(card.locator('df-card')).toHaveCSS('border-top-color', normalCardBorder);
  }
  await expect(page.locator('#required-extras-error')).toHaveText('Choose at least one extra.');
  await axe({ selector: '.df-form-field:has([data-testid="checkbox-group-invalid"])' });

  await cards.last().click();
  await expect(inputs.last()).toBeChecked();
  await expect(group).not.toHaveAttribute('aria-invalid');
  await expect(group).not.toHaveAttribute('aria-describedby');
  for (const input of await inputs.all()) {
    await expect(input).not.toHaveAttribute('aria-invalid');
    await expect(input).not.toHaveAttribute('aria-describedby');
  }
  await expect(page.locator('#required-extras-error')).toHaveCount(0);
});

test('clicking a focused checkbox card does not blur its input @non-legacy', async ({ page }) => {
  await page.goto('/card/checkbox');

  const checkbox = page.getByTestId('checkbox-selected').getByRole('checkbox');
  await checkbox.focus();
  await page.getByTestId('checkbox-selected').click();
  await expect(checkbox).toBeFocused();
  await expect(page.locator('#touches')).toHaveText('Checkbox touches: 0');
});

test('checkbox cards pass axe and a11y snapshot @non-legacy', async ({ page, axe, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'sm', theme });
    await page.goto('/card/checkbox');
    await axe({ selector: '#card-checkbox' });
  }
  await snapshot.expectA11y(page.locator('#card-checkbox'));
});
