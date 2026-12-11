import { test } from '../../test';

test('basic', async ({ page, setView, snapshot, blurActiveElement, ModalPO }) => {
  for (const { theme, rtl } of [
    { theme: 'light', rtl: false },
    { theme: 'dark', rtl: false },
    { theme: 'light', rtl: true }
  ] as const) {
    await setView({ media: 'sm', theme, rtl });
    await page.goto('/modal/basic');

    const modal = ModalPO.get();
    await modal.waitUntilOpen();
    await blurActiveElement();
    await snapshot.expect({ crop: { target: modal.visualRoot, padding: 8 } });
  }
});
