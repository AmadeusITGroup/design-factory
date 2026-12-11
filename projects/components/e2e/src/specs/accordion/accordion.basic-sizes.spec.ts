import { test } from '../../test';

test('basic sizes', async ({ page, setView, snapshot }) => {
  await setView({ media: 'md' });
  await page.goto('/accordion/basic-sizes');
  await snapshot.expect({ padding: 5 });
});

test(`basic sizes axe @legacy`, async ({ page, axe, setView, AccordionPO }) => {
  await page.goto('/accordion/basic-sizes');

  const accordionPO = AccordionPO.get();
  await accordionPO.buttons.nth(0).click();
  await axe();
  await setView({ theme: 'dark' });
  await axe();
});
