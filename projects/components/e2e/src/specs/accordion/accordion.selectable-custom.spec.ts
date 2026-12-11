import { test } from '../../test';
import { expect } from '@playwright/test';

test(`selectable custom @legacy`, async ({ page, snapshot, setView }) => {
  for (const rtl of [false, true] as const) {
    for (const theme of ['light', 'dark'] as const) {
      await setView({ rtl, theme, media: 'md' });
      await page.goto('/accordion/selectable-custom');
      await snapshot.expect({ padding: 5 });
    }
  }
});

test('selectable custom keyboard navigation', async ({ page, AccordionPO }) => {
  await page.goto('/accordion/selectable-custom');
  const accordionPO = AccordionPO.get();

  await accordionPO.selectableInputs.nth(0).focus();
  await expect(accordionPO.getNthBody(0)).not.toBeVisible();
  await page.keyboard.press('Space');
  await expect(accordionPO.getNthBody(0)).toBeVisible();
  await page.keyboard.press('Space');
  //The radio behavior of selectable accordion means that pressing space on an open button will not close it since it cannot be unselected
  await expect(accordionPO.getNthBody(0)).toBeVisible();

  await page.keyboard.press('ArrowDown');
  await expect(accordionPO.selectableInputs.nth(1)).toBeFocused();
  await expect(accordionPO.getNthBody(1)).toBeVisible();

  await page.keyboard.press('Tab');
  //the accordion selectable behaves like a radio group, tabbing will get out of the accordion
  await expect(accordionPO.selectableInputs.nth(0)).not.toBeFocused();
  await expect(accordionPO.selectableInputs.nth(1)).not.toBeFocused();
  await expect(accordionPO.selectableInputs.nth(2)).not.toBeFocused();
  await page.keyboard.press('Shift+Tab');
  // Going back into the group brings focus to the selected item, in this case the second button
  await expect(accordionPO.selectableInputs.nth(1)).toBeFocused();
});

test('selectable custom axe and a11y snapshot', async ({ page, axe, setView, snapshot, AccordionPO }) => {
  await page.goto('/accordion/selectable-custom');
  await axe();
  await setView({ theme: 'dark' });
  await axe();

  const accordionPO = AccordionPO.get();
  await snapshot.expectA11y(accordionPO);
  await accordionPO.selectableInputs.nth(0).click();
  await snapshot.expectA11y(accordionPO, { suffix: 'first-open' });
});
