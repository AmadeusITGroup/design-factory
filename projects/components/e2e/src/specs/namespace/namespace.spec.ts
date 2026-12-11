import { test } from '../../test';

test.describe('namespace body containers', () => {
  test('datepicker input @legacy', async ({ page, snapshot }) => {
    await page.clock.setFixedTime('2024-04-20T12:00:00Z');
    await page.goto('/namespace/datepicker/input');
    await page.getByRole('button').click();
    await snapshot.expect({ target: page.locator('ngb-datepicker'), suffix: 'datepicker-input' });
  });

  test('global progress indicator @legacy', async ({ page, snapshot, setView }) => {
    await setView({ media: 'xs', height: 140 });
    await page.goto('/namespace/global-progress-indicator');
    await page.getByRole('button').click();
    await snapshot.expect({ suffix: 'global-progress-indicator' });
  });

  test('popover @legacy', async ({ page, snapshot }) => {
    await page.goto('/namespace/popover');
    await page.getByRole('button').click();
    await snapshot.expect({ target: page.locator('ngb-popover-window'), suffix: 'popover' });
  });

  test('tooltip @legacy', async ({ page, snapshot }) => {
    await page.goto('/namespace/tooltip');
    await page.getByRole('button').hover();
    await snapshot.expect({ target: page.locator('ngb-tooltip-window'), suffix: 'tooltip' });
  });

  test('typeahead @legacy', async ({ page, snapshot }) => {
    await page.goto('/namespace/typeahead');
    await page.getByLabel('Search Airport').fill('at');
    await snapshot.expect({ target: page.locator('ngb-typeahead-window'), suffix: 'typeahead' });
  });
});
