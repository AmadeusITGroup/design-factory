import { test } from '../../test';

test('close button', async ({ page, setView, snapshot, blurActiveElement, ModalPO }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'xs', theme });
    await page.goto('/modal/basic');

    const modal = ModalPO.get();
    await modal.waitUntilOpen();
    await blurActiveElement();
    await snapshot.expectForStates(modal.closeButton, ['hover', 'active', 'focus', 'focus:hover'], {
      crop: { target: modal.header, padding: 8 }
    });
  }
});
