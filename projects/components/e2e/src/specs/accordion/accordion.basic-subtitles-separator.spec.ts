import { test } from '../../test';

test(`basic subtitles separator`, async ({ page, snapshot, setView, AccordionPO }) => {
  for (const rtl of [false, true] as const) {
    for (const theme of ['light', 'dark'] as const) {
      await setView({ rtl, theme, media: 'md' });
      await page.goto('/accordion/basic-subtitles-separator');

      await snapshot.expect({ suffix: 'basic-subtitles-separator', padding: 5 });
    }
  }

  for (const theme of ['light', 'dark'] as const) {
    await setView({ rtl: false, theme, media: 'md' });
    await page.goto('/accordion/basic-subtitles-separator');

    const [firstAccordionPO, secondAccordionPO] = await AccordionPO.all();

    await snapshot.expectForStates(firstAccordionPO.buttons.nth(0), ['focus', 'hover', 'active', 'focus:hover'], {
      suffix: 'basic-subtitles-end-separator-button',
      padding: 5
    });
    await snapshot.expectForStates(secondAccordionPO.buttons.nth(0), ['focus', 'hover', 'active', 'focus:hover'], {
      suffix: 'basic-subtitles-down-separator-button',
      padding: 5
    });
  }
});

test(`basic subtitles separator axe`, async ({ page, axe, setView, AccordionPO }) => {
  await page.goto('/accordion/basic-subtitles-separator');

  const accordionPO = AccordionPO.get();
  await accordionPO.buttons.nth(0).click();
  await axe();
  await setView({ theme: 'dark' });
  await axe();
});
