import { test } from '../../test';
import { expect } from '@playwright/test';

test(`selectable basic`, async ({ page, resetPage, snapshot, setView, AccordionPO }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme, media: 'md' });
    await page.goto('/accordion/selectable-basic');
    const accordionPO = AccordionPO.get();

    await snapshot.expectForStates(accordionPO.selectableInputs.nth(0), ['focus', 'hover', 'focus:hover'], {
      suffix: 'button',
      padding: 5
    });

    await snapshot.expect({ padding: 5 });
    await accordionPO.selectableInputs.nth(0).click();
    await expect(accordionPO.getNthBody(0)).toBeVisible();
    //needed to reset state on accordion button
    await page.mouse.move(0, 0);
    await snapshot.expect({ suffix: 'first-open', padding: 5 });
    await accordionPO.selectableInputs.nth(1).click();
    await expect(accordionPO.getNthBody(1)).toBeVisible();
    await snapshot.expect({ suffix: 'second-open', padding: 5 });
    // Reset the selected item so the next visual variant starts collapsed.
    await resetPage();
  }
});

test('selectable basic keyboard navigation', async ({ page, AccordionPO }) => {
  await page.goto('/accordion/selectable-basic');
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

test(`selectable basic axe and a11y snapshot`, async ({ page, axe, setView, snapshot, AccordionPO }) => {
  await page.goto('/accordion/selectable-basic');
  await axe();
  await setView({ theme: 'dark' });
  await axe();

  const accordionPO = AccordionPO.get();
  await snapshot.expectA11y(accordionPO);
  await accordionPO.selectableInputs.nth(0).click();
  await snapshot.expectA11y(accordionPO, { suffix: 'first-open' });
});
