import { test } from '../../test';

test('text and icon-only tabs @non-legacy', async ({ page, snapshot, TabSetPO, setView, axe }) => {
  await setView({ media: 'xs' });
  await page.goto('/tabset/labels');
  const tabs = TabSetPO.get();
  await snapshot.expect({ target: tabs.tablist });
  await tabs.select('Details for this record');
  await tabs.expectSelected('Details for this record');
  await snapshot.expect({ target: tabs.tablist, suffix: 'selected' });
  await axe();
});
