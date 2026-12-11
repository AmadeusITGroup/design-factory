import { expect } from '@playwright/test';
import { test } from '../../test';

/**
 * Locks the `activeChange` output semantics. In particular it guards against an extra emission at
 * initialisation, which is the behaviour difference between an RxJS `Subject` (future values only)
 * and a signal exposed as an observable (emits the current value on subscribe).
 */
test('activeChange emits the resolved fragment on init, with no empty emission @non-legacy', async ({
  page,
  setView
}) => {
  await setView({ media: 'lg' });
  await page.goto('/scrollspy/active-change');

  const log = page.locator('.emission-log');

  // Exactly one emission, for the first visible fragment. No leading '(empty)'.
  await expect(log).toHaveText('emissions: nested-1');
});

test('activeChange emits once per active fragment change @non-legacy', async ({ page, setView, ScrollspyPO }) => {
  await setView({ media: 'lg' });
  await page.goto('/scrollspy/active-change');

  const scrollspy = ScrollspyPO.get();
  const log = page.locator('.emission-log');
  await expect(log).toHaveText('emissions: nested-1');

  // Smooth scrolling travels through the intermediate fragments, so those are legitimately reported
  // too. Once the destination is reached, the sequence must end with the clicked fragment.
  await scrollspy.navLinks.getByText('Item 3', { exact: true }).click();
  await scrollspy.expectScrolledTo('nested-3');
  await expect(log).toHaveText(/\|nested-3$/);

  await scrollspy.navLinks.getByText('Item 2', { exact: true }).click();
  await scrollspy.expectScrolledTo('nested-2');
  await expect(log).toHaveText(/\|nested-2$/);
});

test('activeChange does not re-emit the fragment that is already active @non-legacy', async ({
  page,
  setView,
  ScrollspyPO
}) => {
  await setView({ media: 'lg' });
  await page.goto('/scrollspy/active-change');

  const scrollspy = ScrollspyPO.get();
  const log = page.locator('.emission-log');
  await expect(log).toHaveText('emissions: nested-1');

  // Clicking the already-active item must not produce a duplicate emission.
  await scrollspy.navLinks.getByText('Item 1', { exact: true }).click();
  await scrollspy.expectScrolledTo('nested-1');
  await expect(log).toHaveText('emissions: nested-1');
});
