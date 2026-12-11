import { test } from '../../test';
import { expect } from '@playwright/test';

test(`basic left arrow icon`, async ({ page, snapshot, setView, AccordionPO }) => {
  for (const rtl of [false, true] as const) {
    for (const theme of ['light', 'dark'] as const) {
      await setView({ rtl, theme, media: 'md' });
      await page.goto('/accordion/basic-left-arrow-with-icon-close-others');

      await snapshot.expect({ padding: 5 });
    }
  }

  for (const theme of ['light', 'dark'] as const) {
    await setView({ rtl: false, theme, media: 'md' });
    await page.goto('/accordion/basic-left-arrow-with-icon-close-others');

    const accordionPO = AccordionPO.get();
    await snapshot.expectForStates(accordionPO.buttons.nth(0), ['focus', 'hover', 'active', 'focus:hover'], {
      suffix: 'button',
      padding: 5
    });
  }
});

test(`basic left arrow icon closeOthers button`, async ({ page, AccordionPO }) => {
  await page.goto('/accordion/basic-left-arrow-with-icon-close-others');

  const accordionPO = AccordionPO.get();
  // First assessing correct state (first item open, second closed)
  await expect(accordionPO.getNthBody(0)).toBeVisible();
  await expect(accordionPO.getNthBody(1)).not.toBeVisible();

  await accordionPO.buttons.nth(1).click();

  // After clicking on the second item, second item should be open and first one closed (closeOthers functionality)
  await expect(accordionPO.getNthBody(0)).not.toBeVisible();
  await expect(accordionPO.getNthBody(1)).toBeVisible();
});

test(`basic left arrow icon closeOthers axe`, async ({ page, axe, setView, AccordionPO }) => {
  await page.goto('/accordion/basic-left-arrow-with-icon-close-others');

  const accordionPO = AccordionPO.get();
  await accordionPO.buttons.nth(0).click();
  await axe();
  await setView({ theme: 'dark' });
  await axe();
});
