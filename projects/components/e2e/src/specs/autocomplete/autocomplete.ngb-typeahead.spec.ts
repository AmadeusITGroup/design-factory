import { expect } from '@playwright/test';
import { test } from '../../test';

test('ng-bootstrap typeahead snapshots @legacy', async ({ page, snapshot, setView }) => {
  for (const view of [{}, { theme: 'dark' }, { rtl: true, theme: 'light' }] as const) {
    await setView({ media: 'sm', ...view });
    await page.goto('/autocomplete/ngb-typeahead');
    await snapshot.expect({ suffix: 'closed' });
    await page.getByRole('combobox').fill('at');
    await expect(page.getByRole('option')).toHaveText([
      'ATL - Atlanta GA, US',
      'SEA - Seattle WA, US',
      'ATH - Athens, GR'
    ]);
    await snapshot.expect({ crop: { target: page.locator('ngb-typeahead-window') } });
  }
});

test('ng-bootstrap typeahead axe and aria snapshots @legacy', async ({ page, snapshot, setView, axe }) => {
  await setView({ media: 'sm' });
  await page.goto('/autocomplete/ngb-typeahead');
  await snapshot.expectA11y(undefined, { suffix: 'closed' });
  for (const theme of ['light', 'dark'] as const) {
    await setView({ theme });
    await axe();
    await page.getByRole('combobox').fill('at');
    await expect(page.getByRole('option')).toHaveCount(3);
    await axe();
    if (theme === 'light') {
      await snapshot.expectA11y(undefined, { suffix: 'opened' });
    }
    await page.getByRole('combobox').press('Escape');
  }
});
