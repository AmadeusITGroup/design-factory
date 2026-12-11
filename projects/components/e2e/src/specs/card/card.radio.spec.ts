import { expect } from '@playwright/test';
import { test } from '../../test';

test('radio card screenshots and focused state in both themes @non-legacy', async ({
  page,
  resetPage,
  snapshot,
  setView
}) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme });
    await page.goto('/card/radio');
    await resetPage();
    await expect(page.getByTestId('radio-selected').getByRole('radio')).toBeChecked();
    await expect(page.getByTestId('radio-hidden').getByRole('radio')).not.toBeChecked();
    await snapshot.expect({ target: page.locator('#card-radio') });

    const selected = page.getByTestId('radio-selected');
    await snapshot.expectForStates(selected.getByRole('radio'), ['hover', 'focus', 'focus:hover'], {
      target: selected,
      padding: 16
    });
    await page.getByTestId('radio-hidden').click();
    await snapshot.expect({ target: page.locator('#card-radio'), suffix: 'alternate-selection' });
    const disabled = page.getByTestId('radio-disabled');
    await snapshot.expectForStates(disabled, ['hover'], {
      target: disabled,
      suffix: 'disabled',
      padding: 16
    });
  }
});

test('radio card alternate selection in light RTL @non-legacy', async ({ page, snapshot, setView }) => {
  await setView({ theme: 'light', rtl: true });
  await page.goto('/card/radio');
  await page.getByTestId('radio-hidden').click();
  await expect(page.getByTestId('radio-hidden').getByRole('radio')).toBeChecked();
  await snapshot.expect({ target: page.locator('#card-radio'), suffix: 'alternate-selection' });
});

test('radio input uses projected card header and caption @non-legacy', async ({ page }) => {
  await page.goto('/card/radio');
  const card = page.getByTestId('radio-selected');
  const ids = await card
    .locator('df-card-header, df-card-body')
    .evaluateAll((elements) => elements.map((element) => element.id));
  await expect(card.getByRole('radio')).toHaveAttribute('aria-labelledby', ids[0]);
  await expect(card.getByRole('radio')).toHaveAttribute('aria-describedby', ids.slice(1).join(' '));
});

test('radio cards select exclusively with pointer and arrow keys @non-legacy', async ({ page }) => {
  await page.goto('/card/radio');

  const starter = page.getByTestId('radio-selected').getByRole('radio');
  const team = page.getByTestId('radio-hidden').getByRole('radio');
  const enterprise = page.getByTestId('radio-disabled').getByRole('radio');
  await expect(starter).toBeChecked();
  await expect(team).not.toBeChecked();
  await expect(enterprise).toBeDisabled();
  await page.getByTestId('radio-hidden').click();
  await expect(team).toBeChecked();
  await expect(starter).not.toBeChecked();
  await expect(page.locator('#selected-plan')).toHaveText('Selected plan: team');

  await team.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(starter).toBeChecked();
  await expect(team).not.toBeChecked();
  await expect(page.locator('#selected-plan')).toHaveText('Selected plan: starter');
  await starter.focus();
  await page.keyboard.press('ArrowRight');
  await expect(team).toBeChecked();
  await expect(enterprise).not.toBeChecked();
});

test('hidden radio indicator retains an accessible native input @non-legacy', async ({ page }) => {
  await page.goto('/card/radio');

  const card = page.getByTestId('radio-hidden');
  const input = card.locator('input[type="radio"]');
  await expect(input).toHaveCount(1);
  await expect(card.getByRole('radio')).toHaveCount(1);
  await expect(input).toHaveCSS('opacity', '0');
  await input.focus();
  await expect(input).toBeFocused();
});

test('invalid radio group keeps validation and error feedback without custom borders @non-legacy', async ({ page }) => {
  await page.goto('/card/radio');

  const group = page.getByTestId('radio-invalid');
  const normalBorders = await group.evaluate((element) => {
    const style = getComputedStyle(element);
    const probe = document.createElement('div');
    document.body.append(probe);
    const readColor = (token: string) => {
      probe.style.borderColor = style.getPropertyValue(token);
      return getComputedStyle(probe).borderTopColor;
    };
    const colors = {
      card: readColor('--df-color-inert-neutral-main-border'),
      input: readColor('--df-color-input-border')
    };
    probe.remove();
    return colors;
  });
  await expect(group).toHaveAttribute('aria-invalid', 'true');
  await expect(group).toHaveAttribute('aria-describedby', 'required-plan-error');
  await expect(page.locator('#required-plan-error')).toHaveText('Choose a plan.');
  await expect(group.locator('df-card')).toHaveCSS('border-top-color', normalBorders.card);
  await expect(group.getByRole('radio')).toHaveCSS('border-top-color', normalBorders.input);
  await group.getByRole('radio').click();
  await expect(group.getByRole('radio')).toBeChecked();
  await expect(group).not.toHaveAttribute('aria-invalid');
  await expect(group).not.toHaveAttribute('aria-describedby');
  await expect(page.locator('#required-plan-error')).toHaveCount(0);
});

test('clicking a focused radio card does not blur its input @non-legacy', async ({ page }) => {
  await page.goto('/card/radio');

  const radio = page.getByTestId('radio-selected').getByRole('radio');
  await radio.focus();
  await page.getByTestId('radio-selected').click();
  await expect(radio).toBeFocused();
  await expect(page.locator('#touches')).toHaveText('Radio touches: 0');
});

test('radio cards pass axe and a11y snapshot @non-legacy', async ({ page, axe, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'sm', theme });
    await page.goto('/card/radio');
    await axe({ selector: '#card-radio' });
  }
  await snapshot.expectA11y(page.locator('#card-radio'));
});
