import { expect, test } from '@playwright/test';

const cases = [
  { fixture: 'colors', theme: 'light' },
  { fixture: 'colors', theme: 'dark' },
  { fixture: 'layout', theme: 'light' },
  { fixture: 'layout', theme: 'light', mobile: true },
  { fixture: 'links', theme: 'light' },
  { fixture: 'links', theme: 'dark' },
  { fixture: 'font-assets', theme: 'light' },
  { fixture: 'typography', theme: 'light' },
  { fixture: 'typography', theme: 'dark' }
];

const fontAssets = [
  ...[100, 400, 500, 700].flatMap((weight) =>
    ['normal', 'italic'].map((style) => ({ family: 'Amadeus Neue Web', weight, style }))
  ),
  { family: 'Design-Factory-icon', weight: 300, style: 'normal' },
  { family: 'Design-Factory-icon', weight: 900, style: 'normal' },
  { family: 'Font Awesome 6 Pro', weight: 300, style: 'normal' },
  { family: 'Font Awesome 6 Pro', weight: 900, style: 'normal' },
  { family: 'Font Awesome 6 Brands', weight: 400, style: 'normal' }
];

for (const { fixture, theme, mobile } of cases) {
  const name = `${fixture}-${theme}${mobile ? '-mobile' : ''}`;

  test(name, async ({ page }, { config, project }) => {
    if (project.name === 'split' && config.updateSnapshots !== 'none') {
      throw new Error('Only the bundle project can update the shared snapshots. Run with --project=bundle.');
    }

    if (mobile) await page.setViewportSize({ width: 390, height: 640 });
    await page.goto(`/?setup=${project.name}&theme=${theme}`);
    await expect(page.locator('html')).toHaveAttribute('data-df-theme', theme);
    await expect(page.locator('#styles-under-test')).toHaveAttribute('href', `/${project.name}.css`);

    const missingFonts = await page.evaluate(
      async (fonts) => {
        const results = await Promise.all(
          fonts.map(async ({ family, weight, style }) => {
            const faces = await document.fonts.load(`${style} ${weight} 1rem "${family}"`);
            return faces.some(
              (face) => face.weight === String(weight) && face.style === style && face.status === 'loaded'
            );
          })
        );
        await document.fonts.ready;
        return fonts.filter((_, index) => !results[index]);
      },
      fixture === 'font-assets' ? fontAssets : []
    );
    expect(missingFonts).toEqual([]);

    const section = page.locator(`#${fixture}`);
    if (fixture === 'typography') {
      await section
        .getByRole('img')
        .evaluateAll((images) => Promise.all(images.map((image) => (image as HTMLImageElement).decode())));
    }
    await expect(section).toHaveScreenshot(`${name}.png`);

    if (fixture === 'links') {
      const internal = section.getByRole('link', { name: 'Internal link', exact: true });
      const external = section.getByRole('link', { name: /^External link/ });

      await internal.hover();
      await expect(section).toHaveScreenshot(`${name}-internal-hover.png`);
      await external.hover();
      await expect(section).toHaveScreenshot(`${name}-external-hover.png`);

      await page.mouse.move(0, 0);
      await page.keyboard.press('Tab');
      await expect(internal).toBeFocused();
      await expect(section).toHaveScreenshot(`${name}-internal-focus.png`);
      await page.keyboard.press('Tab');
      await expect(external).toBeFocused();
      await expect(section).toHaveScreenshot(`${name}-external-focus.png`);
    }
  });
}
