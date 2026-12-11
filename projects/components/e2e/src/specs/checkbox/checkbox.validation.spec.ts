import { expect } from '@playwright/test';
import { test } from '../../test';

test('validation screenshots', async ({ page, snapshot, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'xs', theme });
    await page.goto('/checkbox/validation');
    await snapshot.expect({ target: page.locator('#validation'), padding: 5 });
  }
});

test('validation error is associated with the checkbox', async ({ page, axe, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/checkbox/validation');

  const target = page.locator('#validation');
  const input = target.getByRole('checkbox');
  const error = target.getByText('Error message goes here', { exact: true });
  const errorId = await error.getAttribute('id');
  await expect(error).toBeVisible();
  expect(errorId).not.toBeNull();
  await expect(input).toHaveAttribute('aria-invalid', 'true');
  await expect(input).toHaveAttribute('aria-describedby', errorId!);

  await input.check();
  await expect(error).toBeHidden();
  await expect(input).not.toHaveAttribute('aria-invalid', 'true');
  await axe({ selector: '#validation' });
  await snapshot.expectA11y(target);
});
