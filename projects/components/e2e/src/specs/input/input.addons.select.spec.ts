import { test } from '../../test';

// `@angular`: React has no DfSelect yet, remove the tag once React has a select.
// `@non-legacy`: there is no legacy select addon equivalent.

test('addons select @angular @non-legacy', async ({ page, snapshot, setView, axe }) => {
  await setView({ media: 'xs' });
  await page.goto('/input/addons/select');
  await snapshot.expect();
  await axe();
  await setView({ media: 'xs', theme: 'dark' });
  await snapshot.expect();
  await axe();
  await setView({ media: 'xs', theme: 'light', rtl: true });
  await snapshot.expect();
  await snapshot.expectA11y();
});

test('addons select opened @angular @non-legacy', async ({ page, snapshot, setView, axe, SelectPO }) => {
  await setView({ media: 'xs' });
  await page.goto('/input/addons/select');
  const select = SelectPO.get();
  await snapshot.expectForStates(select.trigger, ['focus'], { suffix: 'select' });
  await select.open();
  await page.mouse.move(0, 0);
  await snapshot.expect({ suffix: 'opened' });
  await axe({ selector: 'df-select-window' });
});
