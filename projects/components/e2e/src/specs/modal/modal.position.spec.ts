import { test } from '../../test';

test('positioning', async ({ page, resetPage, setView, snapshot, blurActiveElement, ModalPO }) => {
  await setView({ media: 'sm', height: 200 });

  for (const centered of [false, true] as const) {
    await page.goto(`/modal/position?centered=${centered}`);
    // Recreate the service-opened legacy modal so the centered option is applied when it opens.
    await resetPage();
    await ModalPO.get().waitUntilOpen();
    await blurActiveElement();
    await snapshot.expect({
      suffix: centered ? 'centered' : 'default',
      fullViewport: true
    });
  }
});
