import { expect } from '@playwright/test';
import { test } from '../../test';

test('scrollable', async ({ page, setView, snapshot, blurActiveElement, ModalPO }) => {
  await setView({ media: 'sm', height: 400 });
  await page.goto('/modal/scrollable');

  const modal = ModalPO.get();
  await modal.waitUntilOpen();

  const body = modal.visualRoot.locator('#modal-scroll-body');
  const actions = modal.visualRoot.locator('#modal-scroll-actions');
  const start = body.locator('#modal-scroll-start');
  const end = body.locator('#modal-scroll-end');
  const initialScroll = await body.evaluate((element) => ({
    clientHeight: element.clientHeight,
    scrollHeight: element.scrollHeight,
    scrollTop: element.scrollTop
  }));

  expect(await body.evaluate((element) => getComputedStyle(element).overflowY)).toBe('auto');
  expect(initialScroll.scrollHeight).toBeGreaterThan(initialScroll.clientHeight);
  expect(initialScroll.scrollTop).toBe(0);
  await expect(start).toBeInViewport();
  await expect(end).not.toBeInViewport();

  const headerBox = await modal.header.boundingBox();
  const actionsBox = await actions.boundingBox();
  expect(headerBox).not.toBeNull();
  expect(actionsBox).not.toBeNull();

  await blurActiveElement();
  await snapshot.expect({ crop: { target: modal.visualRoot, padding: 8 }, suffix: 'start' });

  await body.evaluate((element) => (element.scrollTop = element.scrollHeight));
  await expect
    .poll(() => body.evaluate((element) => element.scrollTop + element.clientHeight >= element.scrollHeight - 1))
    .toBe(true);

  await expect(start).not.toBeInViewport();
  await expect(end).toBeInViewport();
  await expect.poll(() => modal.visualRoot.evaluate((element) => element.scrollTop)).toBe(0);
  expect(await modal.header.boundingBox()).toEqual(headerBox);
  expect(await actions.boundingBox()).toEqual(actionsBox);

  await snapshot.expect({ crop: { target: modal.visualRoot, padding: 8 }, suffix: 'end' });
});
