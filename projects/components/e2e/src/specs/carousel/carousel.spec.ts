import { expect } from '@playwright/test';
import { test } from '../../test';

test('basic screenshots @legacy', async ({ page, snapshot, CarouselPO }) => {
  const carousel = CarouselPO.get();
  const target = page.locator('#carousel-example');

  await page.goto('/carousel/basic');
  await snapshot.expect({ target, suffix: 'basic' });
  await snapshot.expectForStates(carousel.previous, ['hover'], {
    crop: { target: carousel.previous.locator('.carousel-control-prev-icon'), padding: 4 },
    suffix: 'basic-previous'
  });
  await snapshot.expectForStates(carousel.next, ['hover'], {
    crop: { target: carousel.next.locator('.carousel-control-next-icon'), padding: 4 },
    suffix: 'basic-next'
  });
});

test('basic dark screenshot @legacy', async ({ page, snapshot, setView }) => {
  await setView({ theme: 'dark' });
  await page.goto('/carousel/basic');
  await snapshot.expect({ target: page.locator('#carousel-example'), suffix: 'basic' });
});

test('no controls screenshot @legacy', async ({ page, snapshot }) => {
  await page.goto('/carousel/no-controls');
  await snapshot.expect({ target: page.locator('#carousel-example'), suffix: 'no-controls' });
});

test('renders arrows, indicators and slides @legacy', async ({ page, CarouselPO }) => {
  await page.goto('/carousel/basic');
  const carousel = CarouselPO.get();

  await expect(carousel.previous).toHaveCount(1);
  await expect(carousel.next).toHaveCount(1);
  await expect(carousel.indicators).toHaveCount(3);
  await expect(carousel.slides).toHaveCount(3);
});

for (const name of ['basic', 'no-controls', 'no-wrap']) {
  test(`${name} a11y @legacy`, async ({ page, axe, snapshot, setView }) => {
    await page.goto(`/carousel/${name}`);
    await snapshot.expectA11y(page.locator('#carousel-example'), { suffix: name });
    await axe();

    await setView({ theme: 'dark' });
    await axe();
  });
}
