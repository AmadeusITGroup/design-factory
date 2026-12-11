import { expect } from '@playwright/test';
import { test } from '../../test';

test.skip('navigates with keyboard @legacy', async ({ page, StepperPO, snapshot }) => {
  await page.goto('/stepper/basic');
  const stepper = StepperPO.get();
  const { steps } = stepper;
  await snapshot.expectA11y(stepper, { suffix: 'one' });

  await expect(steps).toHaveCount(3);
  await steps.nth(2).click();
  await expect(steps.nth(2)).toBeFocused();
  await expect(steps.nth(2)).toHaveAttribute('tabindex', '0');

  await page.keyboard.press('ArrowLeft');
  await expect(steps.nth(1)).toBeFocused();
  await expect(steps.nth(1)).toHaveAttribute('tabindex', '0');
  await expect(steps.nth(2)).toHaveAttribute('tabindex', '-1');
  await snapshot.expectA11y(stepper, { suffix: 'two' });

  await page.keyboard.press('ArrowRight');
  await expect(steps.nth(2)).toBeFocused();
  await expect(steps.nth(2)).toHaveAttribute('tabindex', '0');
  await expect(steps.nth(1)).toHaveAttribute('tabindex', '-1');
});

test('navigates with keyboard linear @legacy', async ({ page, StepperPO }) => {
  await page.goto('/stepper/basic?linear=true');
  const stepper = StepperPO.get();
  const { steps } = stepper;

  // Try to click on future step, should not work as the stepper is linear
  await expect(steps).toHaveCount(3);
  await steps.nth(2).click({ force: true });
  await expect(steps.nth(2)).not.toBeFocused();
  await expect(steps.nth(2)).not.toHaveAttribute('tabindex', '0');

  // Focus the active step
  await steps.nth(1).click();
  await expect(steps.nth(1)).toBeFocused();
  // Try to navigate to future step, should not work as the stepper is linear
  await page.keyboard.press('ArrowRight');
  await expect(steps.nth(2)).not.toBeFocused();
  await expect(steps.nth(2)).not.toHaveAttribute('tabindex', '0');

  // Navigate to the first step, allowed as not future step
  await page.keyboard.press('ArrowLeft');
  await expect(steps.nth(0)).toBeFocused();
  await expect(steps.nth(0)).toHaveAttribute('tabindex', '0');
  await expect(steps.nth(1)).toHaveAttribute('tabindex', '-1');

  // Navigate back to the second step, allowed as not future step
  await page.keyboard.press('ArrowRight');
  await expect(steps.nth(1)).toBeFocused();
  await expect(steps.nth(1)).toHaveAttribute('tabindex', '0');
  await expect(steps.nth(0)).toHaveAttribute('tabindex', '-1');
});
