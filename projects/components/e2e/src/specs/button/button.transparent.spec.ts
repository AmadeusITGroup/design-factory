import { test } from '../../test';

test('transparent screenshot', async ({ page, snapshot, setView }) => {
  await setView({ media: 'sm', theme: 'light' });
  await page.goto('/button/transparent');
  await snapshot.expect({ target: page.locator('.demo-grid') });

  await setView({ media: 'sm', theme: 'dark' });
  await snapshot.expect({ target: page.locator('.demo-grid') });
});

test('transparent axe', async ({ page, axe, setView }) => {
  for (const theme of ['light', 'dark'] as const) {
    await setView({ media: 'sm', theme });
    await page.goto('/button/transparent?surface=default');
    await axe();
  }
});

test('transparent state screenshots', async ({ page, snapshot, setView }) => {
  await setView({ media: 'sm', theme: 'light' });
  await page.goto('/button/transparent');

  for (const [id, suffix] of [
    ['transparent-on', 'outline'],
    ['mirror-transparent-on', 'mirror-outline']
  ] as const) {
    const outlineButton = page.locator(`#${id} button`).nth(1);
    await snapshot.expectForStates(
      outlineButton,
      ['focus', 'hover', 'active', 'focus:hover', 'focus:active'] as const,
      {
        target: outlineButton,
        padding: 5,
        suffix
      }
    );
  }

  const textButton = page.locator('#transparent-on button').nth(2);
  await snapshot.expectForStates(textButton, ['focus', 'hover', 'active', 'focus:hover', 'focus:active'] as const, {
    target: textButton,
    padding: 5,
    suffix: 'text'
  });
});
