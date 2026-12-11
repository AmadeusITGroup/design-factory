import { test } from '../../test';

test(`step @legacy`, async ({ page, snapshot, StepperPO, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme, media: 'sm' });
    await page.goto('/stepper/basic');
    const { steps } = StepperPO.get();
    await snapshot.expectForStates(steps.nth(0), ['hover', 'focus', 'focus:hover'], { suffix: 'one' });
    await snapshot.expectForStates(steps.nth(1), ['hover', 'focus', 'focus:hover'], { suffix: 'two' });
    await snapshot.expectForStates(steps.nth(2), ['hover', 'focus', 'focus:hover'], { suffix: 'three' });
  }
});
