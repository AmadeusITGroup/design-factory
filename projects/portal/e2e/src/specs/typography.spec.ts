import { expect } from '@playwright/test';
import { test } from '../test';

const typographyCases = [
  { suffix: 'styles', selector: 'df-demo-fonts-styles' },
  { suffix: 'inline', selector: 'df-demo-fonts-inline' },
  { suffix: 'blockquotes', selector: 'df-demo-fonts-blockquote' },
  { suffix: 'lists', selector: 'df-demo-fonts-list' },
  { suffix: 'overflow', selector: 'df-demo-fonts-wrap' },
  { suffix: 'transform', selector: 'df-demo-fonts-transform' },
  { suffix: 'font-weights', selector: 'df-demo-fonts-weight' }
] as const;

for (const typographyCase of typographyCases) {
  test(typographyCase.suffix, async ({ page, setView, snapshot }) => {
    await setView({ media: typographyCase.suffix === 'lists' ? 'md' : 'xs' });
    await page.goto(`/demos/typography-${typographyCase.suffix}`);
    await expect(page.locator(typographyCase.selector)).toBeVisible();
    await snapshot.expect({ suffix: typographyCase.suffix });
  });
}
