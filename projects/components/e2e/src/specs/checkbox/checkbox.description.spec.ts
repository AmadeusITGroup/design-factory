import { expect } from '@playwright/test';
import { test } from '../../test';

for (const { id, label } of [
  { id: 'description-without-df-label', label: 'without df-label' },
  { id: 'description-with-df-label', label: 'with df-label' }
] as const) {
  test(`described checkbox ${label} is accessible @non-legacy`, async ({ page, axe, snapshot, setView }) => {
    await setView({ media: 'xs' });
    await page.goto('/checkbox/description');

    const target = page.locator(`#${id}`);
    const checkbox = target.getByRole('checkbox');
    const hint = target.locator('.df-hint');
    const hintId = await hint.getAttribute('id');

    expect(hintId).not.toBeNull();
    await expect(checkbox).toHaveAttribute('aria-describedby', hintId!);
    await axe({ selector: `#${id}` });
    await snapshot.expectA11y(target, { suffix: id });
  });
}
