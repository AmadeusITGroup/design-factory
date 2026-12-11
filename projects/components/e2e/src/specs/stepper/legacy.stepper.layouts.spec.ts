import { expect } from '@playwright/test';
import { test } from '../../test';

const route = '/stepper';

test.describe('stepper layouts', () => {
  test('basic in dark mode @legacy', async ({ page, snapshot, setView }) => {
    await setView({ theme: 'dark' });
    await page.goto(`${route}/interactive`);
    await snapshot.expect({ crop: { target: page.getByRole('tablist'), padding: 8 }, suffix: 'second-step' });
  });

  test('basic @legacy', async ({ page, snapshot }) => {
    await page.goto(`${route}/interactive`);
    const target = page.locator('e2e-stepper-basic');
    const secondStep = target.locator('[dfstepperstep]').nth(1);
    const capture = { crop: { target: target.getByRole('tablist'), padding: 8 } };
    await snapshot.expect({ ...capture, suffix: 'second-step' });
    await snapshot.expectForStates(secondStep, ['hover', 'focus', 'focus:hover', 'active'], {
      ...capture,
      suffix: 'second-step'
    });

    const inline = target.getByLabel('Inline');
    const warning = target.getByLabel('Make the step 2 warning');
    await warning.check();
    await inline.check();
    await expect(secondStep).toHaveClass(/df-stepper-step-warning/);
    await expect(secondStep).toHaveCSS('flex-direction', 'row');
    await snapshot.expect({ ...capture, suffix: 'inline-with-warning' });
    await warning.uncheck();
    await target.getByLabel('Make the stepper Linear').check();
    await expect(target.getByRole('tab').last()).toBeDisabled();
    await snapshot.expect({ ...capture, suffix: 'inline-linear' });
    await inline.uncheck();
    await expect(secondStep).toHaveCSS('flex-direction', 'column');
    await snapshot.expect({ ...capture, suffix: 'linear' });
  });

  test('vertical @legacy', async ({ page, snapshot, setView, blurActiveElement }) => {
    await setView({ media: 'xs' });
    await page.goto(`${route}/vertical`);
    const target = page.locator('e2e-stepper-vertical');
    const capture = { crop: { target: target.getByRole('tablist'), padding: 8 } };
    await snapshot.expect({ ...capture, suffix: 'vertical' });
    await target.getByRole('button', { name: 'Make it linear' }).click();
    await expect(target.getByRole('button', { name: 'Make it non linear' })).toBeVisible();
    await blurActiveElement();
    await snapshot.expect({ ...capture, suffix: 'vertical-linear' });
  });

  test('sizes @legacy', async ({ page, snapshot }) => {
    await page.goto(`${route}/sizes`);
    const target = page.locator('e2e-stepper-sizing');
    const capture = { crop: { target: target.getByTestId('stepper-sizes'), padding: 8 } };
    await snapshot.expect({ ...capture, suffix: 'sizes' });
    await target.getByLabel('Inline').check();
    await expect(target.locator('[dfstepperstep].flex-column')).toHaveCount(0);
    await snapshot.expect({ ...capture, suffix: 'sizes-inline' });
  });

  const examples = {
    interactive: 'e2e-stepper-basic',
    vertical: 'e2e-stepper-vertical',
    sizes: 'e2e-stepper-sizing'
  };
  for (const [example, selector] of Object.entries(examples)) {
    test(`${example} axe @legacy`, async ({ page, axe, setView }) => {
      test.fixme(example === 'vertical', 'The legacy vertical stepper renders tabpanels inside its tablist.');
      await page.goto(`${route}/${example}`);
      await expect(page.locator(selector)).toBeVisible();
      await axe({ selector });
      await setView({ theme: 'dark' });
      await axe({ selector });
    });
  }
});
