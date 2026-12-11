import { test } from '../../test';

test('selectable sizes', async ({ page, setView, snapshot }) => {
  await setView({ media: 'md' });
  await page.goto('/accordion/selectable-sizes');
  await snapshot.expect({ padding: 5 });
});

test('selectable sizes axe', async ({ page, axe, setView, AccordionPO }) => {
  await page.goto('/accordion/selectable-sizes');

  const accordionPO = AccordionPO.get();
  await accordionPO.selectableInputs.nth(0).click();
  await axe();
  await setView({ theme: 'dark' });
  await axe();
});
