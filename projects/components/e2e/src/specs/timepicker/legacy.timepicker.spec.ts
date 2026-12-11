import { expect } from '@playwright/test';
import { test } from '../../test';

const route = '/timepicker';

test.describe('timepicker examples', () => {
  test('basic in dark mode @legacy', async ({ page, snapshot, setView }) => {
    await setView({ theme: 'dark' });
    await page.goto(`${route}/basic`);
    await snapshot.expect({ crop: { target: page.locator('ngb-timepicker'), padding: 8 }, suffix: 'basic' });
  });

  test('basic states @legacy', async ({ page, snapshot }) => {
    await page.goto(`${route}/basic`);
    const target = page.locator('ngb-timepicker');
    const incrementHours = target.getByRole('button', { name: 'Increment hours' });
    const capture = { crop: { target, padding: 8 } };
    await snapshot.expect({ ...capture, suffix: 'basic' });
    await snapshot.expectForStates(incrementHours, ['hover', 'active'], { ...capture, suffix: 'arrow' });
    const hoursInput = target.locator('input').first();
    await hoursInput.focus();
    await expect(hoursInput).toBeFocused();
    await snapshot.expect({ ...capture, suffix: 'focused' });
  });

  for (const variant of ['seconds', 'meridian']) {
    test(`${variant} @legacy`, async ({ page, snapshot }) => {
      await page.goto(`${route}/${variant}`);
      await snapshot.expect({ crop: { target: page.locator('ngb-timepicker'), padding: 8 }, suffix: variant });
    });
  }

  test('validation @legacy', async ({ page, snapshot }) => {
    await page.goto(`${route}/validation`);
    const target = page.getByTestId('timepicker-validation');
    await expect(target.getByRole('status')).toBeVisible();
    await snapshot.expect({ crop: { target, padding: 8 }, suffix: 'validation' });
  });

  test('seconds expose input and increment controls @legacy', async ({ page }) => {
    await page.goto(`${route}/seconds`);
    const timepicker = page.locator('ngb-timepicker');
    await expect(timepicker.locator('.ngb-tp-input-container')).toHaveCount(3);
    await expect(timepicker.locator('.ngb-tp-spacer')).toHaveCount(2);
    for (const unit of ['hour', 'minute', 'second']) {
      await expect(timepicker.locator(`.ngb-tp-${unit} input`)).toHaveCount(1);
      await expect(timepicker.locator(`.ngb-tp-${unit} button`)).toHaveCount(2);
    }
  });

  test('12-hour clock exposes meridian @legacy', async ({ page }) => {
    await page.goto(`${route}/meridian`);
    await expect(page.locator('ngb-timepicker .ngb-tp-meridian')).toHaveCount(1);
  });

  for (const name of ['basic', 'seconds', 'meridian', 'steps', 'spinners', 'validation', 'adapter', 'config']) {
    test(`${name} axe @legacy`, async ({ page, axe, setView }) => {
      const selector = `e2e-timepicker-${name}`;
      await page.goto(`${route}/${name}`);
      await expect(page.locator(selector)).toBeVisible();
      await axe({ selector });
      await setView({ theme: 'dark' });
      await axe({ selector });
    });
  }
});
