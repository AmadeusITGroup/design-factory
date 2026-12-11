import { test } from '../../test';

const themes = ['dark', 'light'] as const;

test('basic screenshots', async ({ page, snapshot, setView, RadioPO }) => {
  const demoContainer = page.locator('.demo-container');

  await setView({ media: 'xs', rtl: true });
  await page.goto('/radio/basic?initialValue=option1');
  await snapshot.expect({ target: demoContainer });

  for (const theme of themes) {
    await setView({ rtl: false, theme });
    await page.goto(`/radio/basic?initialValue=option1`);
    const radio = RadioPO.get(2);
    await snapshot.expectForStates(radio.radioInput, ['focus'] as const, {
      target: demoContainer,
      suffix: 'selected'
    });
    await page.goto(`/radio/basic`);
    await snapshot.expectForStates(radio.radioInput, ['focus'] as const, {
      target: demoContainer,
      suffix: 'unselected'
    });
    await page.goto(`/radio/basic?required=true`);
    // touch the three radio groups to trigger the error state
    await RadioPO.get(0).radioInput.focus();
    await RadioPO.get(2).radioInput.focus();
    await RadioPO.get(4).radioInput.focus();
    await snapshot.expectForStates(radio.radioInput, ['focus'] as const, {
      target: demoContainer,
      suffix: 'error'
    });
    await snapshot.expectA11y(undefined, { suffix: 'error' });
    await page.goto(`/radio/basic?disabled=true&initialValue=option1`);
    await snapshot.expect({ target: demoContainer, suffix: 'disabled' });
  }
});

test('basic axe and a11y snapshot', async ({ page, axe, snapshot, setView }) => {
  for (const theme of themes) {
    await setView({ media: 'xs', theme });
    await page.goto('/radio/basic?initialValue=option1');
    await axe();
  }
  await snapshot.expectA11y();
});
