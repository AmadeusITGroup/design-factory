import { test } from '../../test';

test(`selectable basic subtitles icon`, async ({ page, snapshot, setView }) => {
  for (const rtl of [false, true] as const) {
    for (const theme of ['light', 'dark'] as const) {
      await setView({ rtl, theme, media: 'md' });
      await page.goto('/accordion/selectable-basic-with-subtitles-right-with-icon');
      await snapshot.expect({ padding: 5 });
    }
  }
});

test(`selectable basic subtitles icon axe`, async ({ page, axe, setView, AccordionPO }) => {
  await page.goto('/accordion/selectable-basic-with-subtitles-right-with-icon');

  const accordionPO = AccordionPO.get();
  await accordionPO.selectableInputs.nth(0).click();
  await axe();
  await setView({ theme: 'dark' });
  await axe();
});
