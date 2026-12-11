import { test } from '../../test';

const typeLabels = {
  info: 'Info',
  warning: 'Warning',
  error: 'Error'
} as const;

for (const { theme, rtl, types } of [
  { theme: 'light', rtl: false, types: ['info', 'warning', 'error'] },
  { theme: 'dark', rtl: false, types: ['info', 'warning', 'error'] },
  { theme: 'light', rtl: true, types: ['info'] }
] as const) {
  test(`types ${theme}${rtl ? ' rtl' : ''}`, async ({
    page,
    resetPage,
    setView,
    snapshot,
    blurActiveElement,
    axe,
    ModalPO
  }) => {
    await setView({ media: 'xs', theme, rtl });

    for (const type of types) {
      await page.goto(`/modal/types?type=${type}`);
      // Recreate the service-opened legacy modal so options derived from its type are reapplied.
      await resetPage();

      const modal = ModalPO.get();
      await modal.waitUntilOpen();
      await modal.header.getByRole('heading', { name: `${typeLabels[type]} modal` }).waitFor();
      await blurActiveElement();
      await snapshot.expect({ crop: { target: modal.header, padding: 8 }, suffix: type });
      if (!rtl) {
        await axe();
      }
    }
  });
}
