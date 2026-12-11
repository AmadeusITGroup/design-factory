import { test } from '../../test';

test('sizes screenshots @legacy', async ({ page, snapshot, setView }) => {
  await setView({ media: 'xs' });
  await page.goto('/toggle/sizes');
  await snapshot.expect({ target: page.locator('#sizes') });
});

//using a new test since we have a different icon when checked unchecked
test('sizes screenshots @non-legacy', async ({ page, snapshot, setView }) => {
  for (const checked of [false, true]) {
    await setView({ media: 'xs' });
    await page.goto(`/toggle/sizes${checked ? '?checked=1' : ''}`);
    await snapshot.expect({
      target: page.locator('#sizes'),
      suffix: checked ? 'on' : 'off'
    });
  }
});
