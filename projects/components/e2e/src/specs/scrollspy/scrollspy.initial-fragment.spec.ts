import { expect } from '@playwright/test';
import { test } from '../../test';

/**
 * Covers the `active` model input, i.e. the path where the value is present at construction and is
 * handed to `DfScrollSpyService.start()` as the initial fragment. The demo uses two-way binding so
 * the parent signal is also updated when navigation activates another fragment.
 */
test('active model scrolls to and activates the given fragment on init @non-legacy', async ({
  page,
  setView,
  ScrollspyPO
}) => {
  await setView({ media: 'lg' });
  await page.goto('/scrollspy/initial-fragment');

  const scrollspy = ScrollspyPO.get();

  // No user interaction: the container scrolled itself to the requested fragment.
  await scrollspy.expectScrolledTo('nested-3');
  await expect(scrollspy.activeNavLinks).toHaveCount(1);
  await expect(scrollspy.activeNavLinks).toHaveText('Item 3');
  await expect(page.getByTestId('scrollspy-active-value')).toHaveText('nested-3');
  expect(await scrollspy.scrollContainer.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
});

test('initial scroll position is not sticky and navigation still works @non-legacy', async ({
  page,
  setView,
  ScrollspyPO
}) => {
  await setView({ media: 'lg' });
  await page.goto('/scrollspy/initial-fragment');

  const scrollspy = ScrollspyPO.get();
  await scrollspy.expectScrolledTo('nested-3');
  await expect(scrollspy.activeNavLinks).toHaveText('Item 3');
  await expect(page.getByTestId('scrollspy-active-value')).toHaveText('nested-3');

  // The initial fragment does not prevent navigation back to the first one.
  await scrollspy.navLinks.getByText('Item 1', { exact: true }).click();
  await scrollspy.expectScrolledTo('nested-1');
  await expect(scrollspy.activeNavLinks).toHaveText('Item 1');
  await expect(page.getByTestId('scrollspy-active-value')).toHaveText('nested-1');
});

test('parent active model changes scroll to the requested fragment @non-legacy', async ({
  page,
  setView,
  ScrollspyPO
}) => {
  await setView({ media: 'lg' });
  await page.goto('/scrollspy/initial-fragment');

  const scrollspy = ScrollspyPO.get();
  await scrollspy.expectScrolledTo('nested-3');
  await expect(scrollspy.activeNavLinks).toHaveText('Item 3');

  await page.getByTestId('scrollspy-set-item-2').click();

  await scrollspy.expectScrolledTo('nested-2');
  await expect(scrollspy.activeNavLinks).toHaveText('Item 2');
  await expect(page.getByTestId('scrollspy-active-value')).toHaveText('nested-2');
});
