import { test } from '../../test';
import { expect } from '@playwright/test';

test(`basic`, async ({ page, resetPage, snapshot, setView, AccordionPO }) => {
  for (const rtl of [false, true] as const) {
    for (const theme of ['light', 'dark'] as const) {
      await setView({ rtl, theme, media: 'md' });
      await page.goto('/accordion/basic');

      const accordionPO = AccordionPO.get();

      await snapshot.expect({ padding: 5 });

      await accordionPO.buttons.nth(0).click();
      await expect(accordionPO.getNthBody(0)).toBeVisible();
      //needed to reset state on accordion button
      await page.mouse.move(0, 0);

      await snapshot.expect({ suffix: 'first-open', padding: 5 });
      // Reset the open item so the next visual variant starts collapsed.
      await resetPage();
    }
  }

  for (const theme of ['light', 'dark'] as const) {
    await setView({ rtl: false, theme, media: 'md' });
    await page.goto('/accordion/basic');

    const accordionPO = AccordionPO.get();
    await snapshot.expectForStates(accordionPO.buttons.nth(1), ['focus', 'hover', 'active', 'focus:hover'], {
      suffix: 'basic-button',
      padding: 5
    });
  }
});

test('basic keyboard navigation ', async ({ page, AccordionPO }) => {
  await page.goto('/accordion/basic');
  const accordionPO = AccordionPO.get();

  await accordionPO.buttons.nth(0).focus();
  await expect(accordionPO.getNthBody(0)).not.toBeVisible();
  await page.keyboard.press('Enter');
  await expect(accordionPO.getNthBody(0)).toBeVisible();
  await page.keyboard.press('Space');
  await expect(accordionPO.getNthBody(0)).not.toBeVisible();

  await page.keyboard.press('Tab');
  await expect(accordionPO.buttons.nth(1)).toBeFocused();
  await page.keyboard.press('Space');
  await expect(accordionPO.getNthBody(1)).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(accordionPO.getNthBody(1)).not.toBeVisible();

  await page.keyboard.press('Tab');
  //should skip the disabled button
  await expect(accordionPO.buttons.nth(2)).not.toBeFocused();
});

test(`basic axe and a11y snapshot `, async ({ page, axe, setView, snapshot, AccordionPO }) => {
  await page.goto('/accordion/basic');
  await axe();
  await setView({ theme: 'dark' });
  await axe();

  const accordionPO = AccordionPO.get();
  await snapshot.expectA11y(accordionPO);
  await accordionPO.buttons.nth(0).click();
  await snapshot.expectA11y(accordionPO, { suffix: 'first-open' });
});
