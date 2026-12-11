import { expect } from '@playwright/test';
import { test } from '../../test';

const widths = [
  { name: 'default', query: '', width: 500 },
  { name: 'small', query: '?width=sm', width: 300 },
  { name: 'large', query: '?width=lg', width: 800 },
  { name: 'extra-large', query: '?width=xl', width: 1140 }
] as const;

for (const { name, query, width } of widths) {
  test(`width ${name}`, async ({ page, setView, snapshot, blurActiveElement, ModalPO }) => {
    await setView({ media: 'xxxl', height: 132 });
    await page.goto(`/modal/sizes${query}`);

    const modal = ModalPO.get();
    await modal.waitUntilOpen();
    await expect.poll(async () => (await modal.visualRoot.boundingBox())?.width).toBe(width);
    await blurActiveElement();
    await snapshot.expect({ fullViewport: true, suffix: name });
  });
}
