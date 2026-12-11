import { test } from '../../test';

test('mobile', async ({ page, setView, snapshot, blurActiveElement, ModalPO }) => {
  await setView({ media: 'xs', height: 400 });
  await page.goto('/modal/basic');
  await ModalPO.get().waitUntilOpen();
  await blurActiveElement();
  await snapshot.expect({ fullViewport: true });
});
