import { test } from '../../test';

test(`basic number subtitles @legacy`, async ({ page, snapshot, setView }) => {
  for (const rtl of [false, true] as const) {
    for (const theme of ['light', 'dark'] as const) {
      await setView({ rtl, theme, media: 'md' });
      await page.goto('/accordion/basic-with-numbers-with-subtitles');

      await snapshot.expect({ padding: 5 });
    }
  }
});

test(`basic number subtitles axe @legacy`, async ({ page, axe, setView, AccordionPO }) => {
  await page.goto('/accordion/basic-with-numbers-with-subtitles');

  const accordionPO = AccordionPO.get();
  await accordionPO.buttons.nth(0).click();
  await axe();
  await setView({ theme: 'dark' });
  await axe();
});
