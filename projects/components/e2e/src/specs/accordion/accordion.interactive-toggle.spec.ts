import { test } from '../../test';
import { expect } from '@playwright/test';
import { DfAccordionPO } from '@design-factory/page-objects';

for (const rtl of [false, true] as const) {
  for (const theme of ['light', 'dark'] as const) {
    test(`interactive-toggle ${theme}${rtl ? '-rtl' : ''} @non-legacy`, async ({
      page,
      snapshot,
      setView,
      AccordionPO
    }) => {
      await setView({ rtl, theme, media: 'md' });
      await page.goto('/accordion/interactive-toggle');

      const accordionPO = AccordionPO.get() as DfAccordionPO;

      await snapshot.expect({ padding: 5 });

      await accordionPO.interactiveToggle.nth(0).click();
      await expect(accordionPO.interactiveBody.nth(0)).not.toBeVisible();
      await page.mouse.move(0, 0);

      await snapshot.expect({ suffix: 'first-closed', padding: 5 });
    });
  }
}

for (const theme of ['light', 'dark'] as const) {
  test(`interactive-toggle switch ${theme} @non-legacy`, async ({ page, snapshot, setView, AccordionPO }) => {
    await setView({ theme, media: 'md' });
    await page.goto('/accordion/interactive-toggle');

    const accordionPO = AccordionPO.get() as DfAccordionPO;
    const switchInput = accordionPO.interactiveItem.nth(0).locator('.df-toggle-input');

    await snapshot.expectForStates(switchInput, ['focus', 'hover'], {
      suffix: 'switch',
      padding: 5
    });
  });

  test(`interactive-toggle switch checked ${theme} @non-legacy`, async ({ page, snapshot, setView, AccordionPO }) => {
    await setView({ theme, media: 'md' });
    await page.goto('/accordion/interactive-toggle');

    const accordionPO = AccordionPO.get() as DfAccordionPO;
    const switchInput = accordionPO.interactiveItem.nth(0).locator('.df-toggle-input');
    await switchInput.click();
    await page.mouse.move(0, 0);

    await snapshot.expect({ suffix: 'switch-checked', padding: 5 });
  });
}

test('interactive-toggle keyboard navigation @non-legacy', async ({ page, AccordionPO }) => {
  await page.goto('/accordion/interactive-toggle');
  const accordionPO = AccordionPO.get() as DfAccordionPO;

  await accordionPO.interactiveToggle.nth(0).focus();
  await expect(accordionPO.interactiveBody.nth(0)).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(accordionPO.interactiveBody.nth(0)).not.toBeVisible();

  await accordionPO.interactiveToggle.nth(1).focus();
  await page.keyboard.press('Enter');
  await expect(accordionPO.getNthInteractiveBody(1)).toBeVisible();
});

test(`interactive-toggle axe and a11y snapshot @non-legacy`, async ({ page, axe, setView, snapshot, AccordionPO }) => {
  await page.goto('/accordion/interactive-toggle');
  await axe();
  await setView({ theme: 'dark' });
  await axe();

  const accordionPO = AccordionPO.get() as DfAccordionPO;
  await snapshot.expectA11y(accordionPO);
});
