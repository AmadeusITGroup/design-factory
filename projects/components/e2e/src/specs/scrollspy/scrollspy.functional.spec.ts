import { expect } from '@playwright/test';
import { test } from '../../test';

test('basic route scrolling content updates the active item', async ({ page, setView, ScrollspyPO }) => {
  await setView({ media: 'lg' });
  await page.goto('/scrollspy/basic');

  const scrollspy = ScrollspyPO.get();
  const scrollContainer = scrollspy.scrollContainer;

  await expect(scrollspy.activeNavLinks).toHaveText('Item 1');

  await scrollContainer.evaluate((el) => {
    const target = el.querySelector('#nested-2');
    if (target) {
      el.scrollTop = (target as HTMLElement).offsetTop - (el as HTMLElement).offsetTop;
    }
  });
  await expect(scrollspy.activeNavLinks).toHaveText('Item 2');

  await scrollContainer.evaluate((el) => {
    el.scrollTop = 0;
  });
  await expect(scrollspy.activeNavLinks).toHaveText('Item 1');
});

test('basic route clicking an item scrolls its local container', async ({ page, setView, ScrollspyPO }) => {
  await setView({ media: 'lg' });
  await page.goto('/scrollspy/basic');

  const scrollspy = ScrollspyPO.get();
  const scrollContainer = scrollspy.scrollContainer;

  await expect(scrollspy.activeNavLinks).toHaveText('Item 1');
  await expect(scrollContainer.locator('#nested-3')).not.toBeInViewport();

  await scrollspy.navLinks.getByText('Item 3', { exact: true }).click();
  await scrollspy.expectScrolledTo('nested-3');

  await expect.poll(() => scrollContainer.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
  await expect(scrollspy.activeNavLinks).toHaveText('Item 3');
});

test('clicking nested nav link activates child item @non-legacy', async ({ page, setView, ScrollspyPO }) => {
  await setView({ media: 'lg' });
  await page.goto('/scrollspy/basic');

  const scrollspy = ScrollspyPO.get();
  // Click nested Item 3-1
  await scrollspy.navLinks.getByText('Item 3-1', { exact: true }).click();
  await scrollspy.expectScrolledTo('nested-3-1');
  await expect(scrollspy.activeNavLinks).toHaveText('Item 3-1');

  // Click nested Item 1-2
  await scrollspy.navLinks.getByText('Item 1-2', { exact: true }).click();
  await scrollspy.expectScrolledTo('nested-1-2');
  await expect(scrollspy.activeNavLinks).toHaveText('Item 1-2');
});

test('only one nav link is active at a time @non-legacy', async ({ page, setView, ScrollspyPO }) => {
  await setView({ media: 'lg' });
  await page.goto('/scrollspy/basic');

  const scrollspy = ScrollspyPO.get();
  const scrollContainer = scrollspy.scrollContainer;

  // Initially only one active
  await expect(scrollspy.activeNavLinks).toHaveCount(1);

  // After clicking, still only one active
  await scrollspy.navLinks.getByText('Item 2', { exact: true }).click();
  await scrollspy.expectScrolledTo('nested-2');
  await expect(scrollspy.activeNavLinks).toHaveCount(1);
  await expect(scrollspy.activeNavLinks).toHaveText('Item 2');

  // Scroll and verify still only one
  await scrollContainer.evaluate((el) => {
    el.scrollTop = el.scrollHeight;
  });
  await expect(scrollspy.activeNavLinks).toHaveCount(1);
});
