import { test } from '../../../test';

test(`unfilled and untouched @non-legacy`, async ({ page, snapshot, setView }) => {
  await page.goto(`/form-field/number-input/basic`);
  for (const rtl of [false, true] as const) {
    await setView({ rtl, media: 'xs', theme: 'light' });
    await snapshot.expect({ suffix: `unfilled` });
  }
  await setView({ rtl: false, media: 'xs', theme: 'dark' });
  await snapshot.expect({ suffix: `unfilled` });
  await page.getByRole('textbox').focus();
  await snapshot.expect({ suffix: `unfilled-focused` });
});

test(`double error @non-legacy`, async ({ page, snapshot, setView }) => {
  await page.goto(`/form-field/number-input/basic`);
  await page.getByRole('textbox').fill('2000'); // Invalid input to trigger pattern error
  await page.getByRole('textbox').fill('2000x'); // Invalid input to trigger pattern error
  await page.keyboard.press('Tab'); // Move focus out of the input to trigger validation
  for (const rtl of [false, true] as const) {
    await setView({ rtl, media: 'xs', theme: 'light' });
    await snapshot.expect({ suffix: `double-error` });
  }
  await setView({ rtl: false, media: 'xs', theme: 'dark' });
  await snapshot.expect({ suffix: `double-error` });
  await snapshot.expectForStates(page.getByRole('textbox'), ['focus'], { suffix: 'double-error-focused' });
});

test(`submit invalid form @non-legacy`, async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto(`/form-field/number-input/basic`);
  await page.getByRole('button', { name: 'Submit' }).click();
  await snapshot.expect({ suffix: `submit-invalid-form` });
});

test(`unfilled and untouched axe and a11y snapshot @non-legacy`, async ({ page, axe, snapshot, setView }) => {
  await page.goto(`/form-field/number-input/basic`);
  await snapshot.expectA11y();
  await axe();
  await setView({ theme: 'dark' });
  await axe();
});

test(`double error axe and a11y snapshot @non-legacy`, async ({ page, axe, snapshot, setView }) => {
  await page.goto(`/form-field/number-input/basic`);
  await page.getByRole('textbox').fill('2000'); // Invalid input to trigger pattern error
  await page.getByRole('textbox').fill('2000x'); // Invalid input to trigger pattern error
  await page.keyboard.press('Tab'); // Move focus out of the input to trigger validation
  await snapshot.expectA11y(undefined, { suffix: 'double-error' });
  await axe();
  await setView({ theme: 'dark' });
  await axe();
});
