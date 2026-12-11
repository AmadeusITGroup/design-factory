import type { State } from '@design-factory/playwright-testing';
import { test } from '../../test';

const linkStates: State[] = ['focus', 'hover', 'active', 'focus:hover'];

test('with icon rendering and warning link states @legacy', async ({ page, snapshot, setView, ScrollspyPO }) => {
  await setView({ media: 'lg' });
  await page.goto('/scrollspy/with-icon');

  const scrollspy = ScrollspyPO.get();
  const menu = scrollspy.locatorRoot.locator('nav').first();
  await snapshot.expect({ target: menu });

  await setView({ rtl: true });
  await snapshot.expect({ target: menu });

  for (const theme of ['light', 'dark'] as const) {
    await setView({ rtl: false, theme });

    const warningLink = scrollspy.navLinks.getByText('Item 2', { exact: true });
    await snapshot.expect({ target: warningLink, suffix: 'warning-navlink-normal', padding: 10 });
    await snapshot.expectForStates(warningLink, linkStates, {
      target: warningLink,
      suffix: 'warning-navlink',
      padding: 10
    });
  }
});

test('with icon axe and a11y snapshot @legacy', async ({ page, axe, setView, snapshot, ScrollspyPO }) => {
  await page.goto('/scrollspy/with-icon');
  await axe({ selector: '.scrollspy-demo', ignoreIncomplete: ['color-contrast'] });
  await setView({ theme: 'dark' });
  await axe({ selector: '.scrollspy-demo', ignoreIncomplete: ['color-contrast'] });
  await snapshot.expectA11y(ScrollspyPO.get());
});
