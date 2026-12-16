import { expect, type Locator } from '@playwright/test';
import { test } from '../test';

const root = '/foundations/data-visualization';
const guidelinesRoute = `${root}/guidelines`;
const palettesRoute = `${root}/color-and-palette`;
const accessibilityRoute = `${root}/accessibility`;
const builderRoute = `${root}/builder`;
const sections = ['Color builder'];

async function canvasSignature(chart: Locator): Promise<number[]> {
  return chart.locator('canvas').evaluateAll((canvases) =>
    canvases.map((canvas) => {
      const image = (canvas as HTMLCanvasElement).toDataURL();
      let hash = 0;
      for (let index = 0; index < image.length; index++) hash = (Math.imul(hash, 31) + image.charCodeAt(index)) | 0;
      return hash;
    })
  );
}

test('data visualization is organized into five pages with three overview charts', async ({ page }) => {
  await page.goto(`${root}/overview`);
  const tabs = page.getByRole('tab');
  await expect(tabs).toHaveText(['Overview', 'Guidelines', 'Colors palettes', 'Accessibility', 'Builder']);
  const overview = page.locator('df-demo-dataviz-overview-charts');
  await expect(overview).toHaveCount(1);
  await expect(page.getByRole('img', { name: 'creating a standard' })).toHaveCount(0);
  const context = page.getByText('This foundational page aims to establish uniform guidelines', { exact: false });
  const overviewBox = await overview.boundingBox();
  const contextBox = await context.boundingBox();
  expect(overviewBox).not.toBeNull();
  expect(contextBox).not.toBeNull();
  if (!overviewBox || !contextBox) throw new Error('Overview charts and context must be visible');
  expect(overviewBox.y).toBeGreaterThanOrEqual(contextBox.y + contextBox.height);
  const charts = overview.locator('df-demo-palette-chart [role="img"]');
  await expect(charts).toHaveCount(3);
  expect(await charts.evaluateAll((elements) => elements.map((element) => element.getAttribute('aria-label')))).toEqual(
    ['Pie chart', 'Bar chart', 'Area chart']
  );
  const positions = await charts.evaluateAll((elements) =>
    elements.map((element) => {
      const { x, y, width } = element.getBoundingClientRect();
      return { x, y, width };
    })
  );
  expect(positions.every(({ width }) => width > 0)).toBe(true);
  if ((page.viewportSize()?.width ?? 0) >= 768) {
    expect(positions[0].y).toBe(positions[1].y);
    expect(positions[1].y).toBe(positions[2].y);
    expect(positions[0].x).toBeLessThan(positions[1].x);
    expect(positions[1].x).toBeLessThan(positions[2].x);
  }
  await page.getByRole('tab', { name: 'Guidelines' }).click();
  await expect(page.getByRole('heading', { name: 'General principles' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Categorical (or Qualitative)' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Sequential', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Diverging', exact: true })).toBeVisible();
  await expect(page.locator('df-demo-palette-workbench')).toHaveCount(0);
});

test('encoding guidelines show an example for each chart type', async ({ page }) => {
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(guidelinesRoute);
    const examples = page.locator('df-demo-dataviz-encoding-example');
    await expect(examples).toHaveCount(5);

    for (const [heading, label, caption] of [
      [
        'Categorical (or Qualitative)',
        'Bookings by region, with a different color for each region',
        'Example: compare bookings across regions using distinct colors.'
      ],
      [
        'Sequential',
        'Occupancy by day and month using a sequential color scale',
        'Example: show occupancy from low to high with a single color ramp.'
      ],
      [
        'Diverging',
        'Revenue variance by region and quarter, centered on zero',
        'Example: show revenue variance above and below a zero baseline.'
      ],
      [
        'Semantic',
        'Daily service level with Friday highlighted and labeled below the 90 percent SLA target',
        'Example: highlight the day below the service-level target with a labeled status color.'
      ],
      [
        'Neutral',
        'Bookings by region with Europe emphasized in blue and Asia, Americas, and Other in neutral gray',
        'Example: emphasize Europe in blue and keep the other regions visible in neutral gray.'
      ]
    ]) {
      const example = page
        .getByRole('heading', { name: heading, exact: true })
        .locator('xpath=following::df-demo-dataviz-encoding-example[1]');
      const chart = example.locator('df-demo-palette-chart');
      await expect(example.getByRole('figure')).toHaveAccessibleName(caption);
      await expect(example.locator('figure > figcaption')).toBeVisible();
      await expect(chart.getByRole('img')).toHaveAttribute('aria-label', label);
      await expect(chart.locator('tbody tr').first()).toBeAttached();
      await expect
        .poll(() =>
          chart.evaluate((element) =>
            [...element.querySelectorAll('canvas')].some((canvas) => {
              const pixels = canvas.getContext('2d')?.getImageData(0, 0, canvas.width, canvas.height).data;
              if (!pixels) return false;
              const colors = new Set<string>();
              for (let offset = 0; offset < pixels.length; offset += 400) {
                if (pixels[offset + 3]) colors.add(`${pixels[offset]},${pixels[offset + 1]},${pixels[offset + 2]}`);
              }
              return colors.size > 3;
            })
          )
        )
        .toBe(true);
    }

    await expect(examples.nth(1).locator('tbody tr').filter({ hasText: 'Mon / Jan' }).locator('td').last()).toHaveText(
      '44%'
    );
    await expect(examples.nth(2).locator('tbody tr').filter({ hasText: 'EMEA / Q1' }).locator('td').last()).toHaveText(
      '8%'
    );
    const neutral = examples.nth(4);
    const legend = neutral.getByRole('list', { name: 'Chart legend' });
    await expect(legend.getByRole('listitem')).toHaveText(['Europe (emphasis)', 'Asia, Americas and Other (context)']);
    const chartBounds = await neutral.getByRole('img').boundingBox();
    const legendBounds = await legend.boundingBox();
    expect(chartBounds).not.toBeNull();
    expect(legendBounds).not.toBeNull();
    if (!chartBounds || !legendBounds) throw new Error('Neutral chart and legend must be visible');
    expect(legendBounds.y).toBeGreaterThanOrEqual(chartBounds.y + chartBounds.height);
    await expect
      .poll(() =>
        examples
          .nth(3)
          .locator('canvas')
          .first()
          .evaluate((canvas: HTMLCanvasElement) => {
            const context = canvas.getContext('2d');
            if (!context) return false;
            const pixels = context.getImageData(0, canvas.height - 32, canvas.width, 32).data;
            let blue = false;
            let red = false;
            for (let offset = 0; offset < pixels.length; offset += 4) {
              const [r, g, b, alpha] = pixels.subarray(offset, offset + 4);
              blue ||= alpha > 0 && b > 130 && b > r * 1.4 && b > g * 1.4;
              red ||= alpha > 0 && r > 140 && r > g * 1.4 && r > b * 1.4;
            }
            return blue && red;
          })
      )
      .toBe(true);
    await expect(page.locator('df-md-dos df-demo-dataviz-encoding-example')).toHaveCount(0);
    await expect(page.locator('df-md-donts df-demo-dataviz-encoding-example')).toHaveCount(0);
  }
});

test('encoding guidance follows its chart and is removed from the builder', async ({ page }) => {
  await page.goto(guidelinesRoute);
  for (const [index, [dos, donts]] of [
    [
      [
        'Keep category colors stable across charts, sorting, filtering and themes.',
        'Add labels, marker shapes or line styles when needed.'
      ],
      ["Don't use palette order to imply rank.", "Don't assign colors arbitrarily."]
    ],
    [
      ['Choose one color family for the metric.', 'Make the low-to-high direction clear and consistent.'],
      [
        "Don't switch color families within a scale.",
        "Don't use a sequential ramp for unordered categories.",
        "Don't use semantic colors unless the data carries that meaning."
      ]
    ],
    [
      [
        'Label the baseline and both directions.',
        'Keep a neutral midpoint and balance visual weight on each side.',
        'Use status colors only when the directions carry those meanings.'
      ],
      [
        "Don't use diverging colors without a meaningful reference.",
        "Don't present focus/context as below-versus-above-baseline data.",
        "Don't imply success or failure from direction alone."
      ]
    ],
    [
      [
        'Use semantic colors for their intended status meaning.',
        'Make the status and its context clear with labels, icons, or a target.'
      ],
      [
        "Don't use semantic colors as arbitrary category colors.",
        "Don't imply success or failure from an increase or decrease alone.",
        "Don't rely on color alone to communicate status."
      ]
    ],
    [
      [
        'Keep supporting data visible and clearly labeled.',
        'Use neutral colors consistently to separate context from emphasis.'
      ],
      [
        "Don't use neutral colors to compare previous and current periods.",
        "Don't represent missing values as zero or ordinary categories.",
        "Don't use a background token to encode primary data."
      ]
    ]
  ].entries()) {
    const example = page.locator('df-demo-dataviz-encoding-example').nth(index);
    const guidance = example.locator('xpath=following::df-md-col-2[1]');
    await expect(guidance.locator('df-md-dos li')).toHaveText([...dos]);
    await expect(guidance.locator('df-md-donts li')).toHaveText([...donts]);
  }

  await page.goto(builderRoute);
  for (const section of ['categorical-builder', 'sequential-examples', 'diverging-examples']) {
    await expect(
      page.locator(`section[aria-labelledby="${section}"] df-md-dos, section[aria-labelledby="${section}"] df-md-donts`)
    ).toHaveCount(0);
  }
});

test('semantic token accordions group meanings and retain color copying', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(palettesRoute);
  const section = page.locator('df-demo-semantic-neutral-tokens');
  const meanings = ['Positive or success', 'Warning', 'Negative or critical', 'Attention', 'Neutral'];
  await expect(section.getByRole('heading', { level: 3 })).toHaveText(meanings);
  await expect(section.locator('table')).toHaveCount(0);
  for (const meaning of meanings) {
    const accordion = section.getByRole('button', { name: meaning, exact: true });
    await expect(accordion).toHaveAttribute('aria-expanded', 'false');
    await accordion.click();
  }
  await expect(section.locator('df-demo-token-example')).toHaveCount(15);
  const neutral = section.locator('df-accordion').last();
  await expect(neutral.locator('df-demo-token-example')).toHaveCount(3);
  await expect(neutral.locator('.row > div > div:first-child')).toHaveText([
    'Other / less important data',
    'Supporting information',
    'Background only'
  ]);
  await neutral.getByRole('button', { name: 'Copy --df-color-dataVisualization-categorical-neutral-60' }).click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe('--df-color-dataVisualization-categorical-neutral-60');
  const firstCard = section.locator('df-demo-token-example').first();
  await expect(firstCard).toContainText('df/color/dataVisualization/semantic/positive/30');
  await firstCard.getByRole('button', { name: 'Copy --df-color-dataVisualization-semantic-positive-30' }).click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe('--df-color-dataVisualization-semantic-positive-30');
});

test('palette token cards show light and dark values in both themes', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto(palettesRoute);
  await page.getByRole('button', { name: 'Categorical token values', exact: true }).click();
  await page.getByRole('button', { name: 'Positive or success', exact: true }).click();
  const categorical = page
    .locator('section[aria-labelledby="categorical-token-palettes"] df-demo-token-example')
    .filter({ hasText: 'df/color/dataVisualization/categorical/default/sky' });
  const semantic = page.locator('df-demo-semantic-neutral-tokens df-demo-token-example').first();

  for (const scheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    await expect(categorical.locator('.flex-grow-1 > div:nth-child(2)')).toHaveText('Light: #104EA4 / Dark: #61A2FF');
    await expect(categorical.getByRole('img', { name: 'Light: #104EA4' }).locator('div')).toHaveCSS(
      'background-color',
      'rgb(16, 78, 164)'
    );
    await expect(categorical.getByRole('img', { name: 'Dark: #61A2FF' }).locator('div')).toHaveCSS(
      'background-color',
      'rgb(97, 162, 255)'
    );
    await expect(semantic.locator('.flex-grow-1 > div:nth-child(2)')).toHaveText('Light: #beffab / Dark: #19571d');
    await expect(semantic.getByRole('img', { name: 'Light: #beffab' }).locator('div')).toHaveCSS(
      'background-color',
      'rgb(190, 255, 171)'
    );
    await expect(semantic.getByRole('img', { name: 'Dark: #19571d' }).locator('div')).toHaveCSS(
      'background-color',
      'rgb(25, 87, 29)'
    );
  }
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const copy = categorical.getByRole('button', { name: 'Copy --df-color-dataVisualization-categorical-default-sky' });
    await expect(copy).toBeVisible();
    const fits = await copy.evaluate((button) => {
      const card = button.parentElement!.getBoundingClientRect();
      const bounds = button.getBoundingClientRect();
      return bounds.left >= card.left && bounds.right <= card.right && bounds.right <= window.innerWidth;
    });
    expect(fits).toBe(true);
  }
});

test('palette workbench keeps the documentation structure and interactive controls', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(palettesRoute);
  const workbench = page.locator('df-demo-palette-workbench');
  await expect(page.locator('df-demo-semantic-colors')).toHaveCount(1);
  await expect(page.locator('df-demo-neutral-colors')).toHaveCount(1);
  await expect(workbench.locator('section[aria-labelledby="categorical-reference"]')).toHaveCount(0);
  const tokenPalettesSection = workbench.locator('section[aria-labelledby="categorical-token-palettes"]');
  const categoricalExample = tokenPalettesSection.locator('.example-panel');
  await expect(categoricalExample).toHaveCount(1);
  await expect(categoricalExample.getByRole('img', { name: 'Categorical preset chart' })).toBeVisible();
  await expect(tokenPalettesSection.locator(':scope > .table-responsive > table')).toHaveCount(0);
  await tokenPalettesSection.getByRole('button', { name: 'Categorical token values', exact: true }).click();
  await tokenPalettesSection.getByRole('button', { name: 'Additional categorical tokens', exact: true }).click();
  const tokenGroups = tokenPalettesSection.locator('df-accordion');
  const tokenCards = tokenGroups.nth(0).locator('df-demo-token-example');
  await expect(tokenCards.locator('.flex-grow-1 > div:first-child')).toHaveText(
    ['primary', 'secondary', 'crimson', 'sky', 'fuchsia', 'tip'].flatMap((slot) => [
      `df/color/dataVisualization/categorical/default/${slot}`,
      `df/color/dataVisualization/categorical/alt/${slot}`
    ])
  );
  await tokenCards
    .nth(7)
    .getByRole('button', { name: 'Copy --df-color-dataVisualization-categorical-alt-sky' })
    .click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe('--df-color-dataVisualization-categorical-alt-sky');
  await expect(tokenPalettesSection.locator('p code').first()).toHaveCSS('display', 'inline');
  await expect(tokenCards).toHaveCount(12);
  await expect(tokenGroups.nth(1).locator('df-demo-token-example')).toHaveCount(10);
  await expect(tokenGroups.nth(1).locator('.row > div > div:first-child')).toHaveText(
    Array.from({ length: 10 }, (_, index) => `Chromatic-${index + 1}`)
  );
  await expect(tokenGroups.nth(1).locator('df-demo-token-example .flex-grow-1 > div:first-child')).toHaveText([
    'df/color/dataVisualization/categorical/forest/80',
    'df/color/dataVisualization/categorical/pumpkin/30',
    'df/color/dataVisualization/categorical/pumpkin/60',
    'df/color/dataVisualization/categorical/canary/60',
    'df/color/dataVisualization/categorical/crimson/80',
    'df/color/dataVisualization/categorical/sky/90',
    'df/color/dataVisualization/categorical/teal/50',
    'df/color/dataVisualization/categorical/teal/70',
    'df/color/dataVisualization/categorical/lavender/40',
    'df/color/dataVisualization/categorical/lavender/60'
  ]);
  const sequentialPalettes = workbench.locator('section[aria-labelledby="sequential-palettes"]');
  const divergingPalettes = workbench.locator('section[aria-labelledby="diverging-palettes"]');
  await expect(sequentialPalettes).toContainText('Sequential scales show ordered or continuous values');
  await expect(sequentialPalettes.locator('df-md-dos, df-md-donts')).toHaveCount(0);
  await expect(divergingPalettes).toContainText(
    'Use a diverging scale only when values vary around a meaningful reference'
  );
  await expect(divergingPalettes.locator('df-md-dos, df-md-donts')).toHaveCount(0);
  await expect(page.getByText('Semantic colors carry explicit meaning', { exact: false })).toBeVisible();
  const semanticColors = page.locator('df-demo-semantic-neutral-tokens');
  await expect(semanticColors).toHaveCount(1);
  await expect(semanticColors.locator('df-accordion')).toHaveCount(5);
  await expect(sequentialPalettes.locator('.example-swatch').first()).toBeVisible();
  await expect(divergingPalettes.locator('.example-swatch').first()).toBeVisible();
  await sequentialPalettes.locator('.example-swatch').first().click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe('--df-color-dataVisualization-sequential-main-10');
  await page.goto(accessibilityRoute);
  const accessibleCharts = page.locator('df-demo-accessible-chart-design');
  await expect(accessibleCharts).toBeVisible();
  await expect(accessibleCharts.locator('df-demo-palette-chart')).toHaveCount(6);
  for (const name of [
    'Category distinguishability',
    'Small marks and chart boundaries',
    'Alternatives beyond visual encoding',
    'Touch target size for chart interactions',
    'Zoom and scaling resilience',
    'Screen reader chart naming and context'
  ]) {
    await expect(page.getByRole('heading', { name, exact: true })).toBeVisible();
  }
  await expect(workbench).toHaveCount(0);
  await page.goto(palettesRoute);
  await expect(page.getByText('Semantic colors carry explicit meaning', { exact: false })).toBeVisible();
  await expect(page.getByText('Neutral colors can de-emphasize', { exact: false })).toBeVisible();
  await expect(page.locator('df-md-dos').filter({ hasText: 'Use semantic colors only' })).toHaveCount(0);
  await expect(page.locator('df-md-donts').filter({ hasText: "Don't use semantic colors as" })).toHaveCount(0);
  const examples = page.locator('df-demo-semantic-colors, df-demo-neutral-colors, df-demo-palette-workbench');
  await expect(examples).toHaveCount(3);
  expect(await examples.evaluateAll((elements) => elements.map((element) => element.tagName.toLowerCase()))).toEqual([
    'df-demo-palette-workbench',
    'df-demo-semantic-colors',
    'df-demo-neutral-colors'
  ]);
  const neutralChart = page.locator('df-demo-neutral-colors [role="img"]');
  await expect(neutralChart).toHaveAttribute(
    'aria-label',
    'Routes by region, with less prominent categories including Other shown in neutral gray'
  );
  const neutralDataId = await neutralChart.getAttribute('aria-describedby');
  await expect(page.locator(`#${neutralDataId}`)).toHaveRole('table');
  const semanticCharts = page.locator('df-demo-semantic-colors [role="img"]');
  await expect(semanticCharts).toHaveCount(1);
  const describedByIds = await page
    .locator('df-demo-palette-chart [role="img"]')
    .evaluateAll((charts) => charts.map((chart) => chart.getAttribute('aria-describedby')));
  expect(describedByIds.every((id) => id)).toBe(true);
  expect(new Set(describedByIds).size).toBe(describedByIds.length);
  await expect(page.locator(`#${describedByIds[0]}`)).toHaveRole('table');
  const serviceLevelDataId = await semanticCharts.first().getAttribute('aria-describedby');
  const serviceLevelData = page.locator(`#${serviceLevelDataId}`);
  const referenceRow = serviceLevelData.locator('tbody tr').filter({ hasText: 'SLA target' });
  await expect(referenceRow.locator('td')).toHaveText(['Reference', 'y 90']);
  await expect(referenceRow.locator('th')).toHaveText('SLA target');
  const scatterRow = serviceLevelData.locator('tbody tr').filter({ hasText: 'Point 1' });
  await expect(scatterRow.locator('td')).toHaveText(['Below SLA', 'x Fri, SLA attainment (%) 82']);
  await expect(scatterRow.locator('th')).toHaveText('Point 1');
  const categoricalPanel = workbench.locator('section[aria-labelledby="categorical-token-palettes"] .example-panel');
  const categoricalChart = categoricalPanel.locator('df-demo-palette-chart');
  await expect(categoricalPanel.getByLabel('Categorical series').locator('option:checked')).toHaveText('3');
  const presetCssPalette = '--df-theme-primary-60, --df-theme-danger-30, --df-theme-tip-60';
  await categoricalPanel.getByRole('button', { name: 'Copy CSS palette' }).click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(presetCssPalette);
  await expect(
    page.locator('df-demo-toast-container .df-toast-success').filter({ hasText: `Copied ${presetCssPalette}` })
  ).toHaveText(`Copied ${presetCssPalette}`);

  await categoricalPanel.getByLabel('Categorical series').selectOption({ label: '6' });
  const beforePalette = await canvasSignature(categoricalChart);
  await categoricalPanel
    .getByLabel('Categorical palette', { exact: true })
    .selectOption({ label: 'Core Secondary (6 colors)' });
  await expect.poll(() => canvasSignature(categoricalChart)).not.toEqual(beforePalette);
  const comparisonSky = categoricalPanel.getByRole('button', {
    name: 'Copy Sky 30: --df-color-dataVisualization-categorical-alt-sky'
  });
  await expect(comparisonSky).toBeVisible();
  await comparisonSky.click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe('--df-color-dataVisualization-categorical-alt-sky');
  await categoricalPanel.getByRole('button', { name: 'Copy CSS palette' }).click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain('--df-color-dataVisualization-categorical-alt-sky');
  await categoricalPanel.getByLabel('Categorical series').selectOption({ label: '5' });
  await expect(categoricalPanel.locator('.example-swatch')).toHaveCount(5);
  await categoricalPanel.getByLabel('Add Cloud for N/A').check();
  await expect(categoricalPanel.locator('.example-swatch')).toHaveCount(6);
  const beforeType = await canvasSignature(categoricalChart);
  await categoricalPanel.getByLabel('Categorical chart type').selectOption('pie');
  await expect.poll(() => canvasSignature(categoricalChart)).not.toEqual(beforeType);

  await page.goto(builderRoute);
  await expect(page.locator('[ngh]')).toHaveCount(0);
  await expect(page.getByRole('tab', { name: 'Builder', exact: true })).toHaveAttribute('href', builderRoute);
  await expect(page.locator('df-demo-semantic-colors, df-demo-neutral-colors')).toHaveCount(0);
  await expect(
    workbench.locator('section[aria-labelledby="sequential-examples"], section[aria-labelledby="diverging-examples"]')
  ).toHaveCount(0);
  await expect(workbench.getByRole('heading', { name: 'Create a custom palette', exact: true })).toBeVisible();
  await expect(workbench.locator('details')).toHaveCount(0);
  await expect(workbench.getByLabel('Categorical palette')).toHaveCount(0);
  await expect(page.getByRole('tab', { name: 'Palette workbench', exact: true })).toHaveCount(0);
  await expect(page.getByRole('tab', { name: 'Colors palettes', exact: true })).toHaveAttribute('href', palettesRoute);

  await workbench.getByLabel('Chart type').selectOption('pie');

  const picker = workbench.getByRole('group', { name: 'Custom categorical colors' });
  await picker.getByRole('button', { name: 'Sky 60', exact: true }).click();
  await picker.getByRole('button', { name: 'Violet 60', exact: true }).click();
  await expect(picker.getByRole('button', { pressed: true })).toHaveCount(2);
  await expect(workbench.getByRole('list', { name: 'Chart contrast guidance' })).toBeVisible();
  await workbench.getByRole('button', { name: 'Copy palette' }).click();
  const copiedPalette =
    '--df-color-dataVisualization-categorical-default-sky, --df-color-dataVisualization-categorical-default-tip';
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(copiedPalette);
  await expect(
    page.locator('df-demo-toast-container .df-toast-success').filter({ hasText: `Copied ${copiedPalette}` })
  ).toHaveText(`Copied ${copiedPalette}`);
  await workbench.getByRole('button', { name: 'Clear selection' }).click();
  await expect(picker.getByRole('button', { pressed: true })).toHaveCount(0);
});

test('categorical palette controls remain clickable in a narrow content column', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(palettesRoute);
  await expect(page.locator('[ngh]')).toHaveCount(0);
  const workbench = page.locator('df-demo-palette-workbench');
  await workbench.evaluate((element) => (element.style.width = '200px'));
  const panel = workbench.locator('section[aria-labelledby="categorical-token-palettes"] .example-panel');
  await panel.getByLabel('Categorical series').selectOption({ label: '6' });
  await panel.getByLabel('Categorical palette', { exact: true }).selectOption({ label: 'Core Secondary (6 colors)' });
  await panel.getByRole('button', { name: 'Copy CSS palette' }).click({ timeout: 5000 });
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain('--df-color-dataVisualization-categorical-alt-sky');
});

test('categorical token accordions copy CSS variables', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.setViewportSize({ width: 1920, height: 900 });
  await page.goto(palettesRoute);
  const section = page.locator('section[aria-labelledby="categorical-token-palettes"]');
  await section.getByRole('button', { name: 'Categorical token values', exact: true }).click();
  await section.getByRole('button', { name: 'Additional categorical tokens', exact: true }).click();
  const groups = section.locator('df-accordion');
  for (const [group, token] of [
    [0, '--df-color-dataVisualization-categorical-default-primary'],
    [0, '--df-color-dataVisualization-categorical-alt-primary'],
    [1, '--df-color-dataVisualization-categorical-forest-80']
  ] as const) {
    await groups
      .nth(group)
      .getByRole('button', { name: `Copy ${token}`, exact: true })
      .click();
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(token);
    await expect(
      page.locator('df-demo-toast-container .df-toast-success').filter({ hasText: `${token} copied to clipboard` })
    ).toHaveText(`${token} copied to clipboard`);
  }
});

test('palette workbench displays copy feedback in a DF toast', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(builderRoute);
  await expect(page.locator('[ngh]')).toHaveCount(0);
  const workbench = page.locator('df-demo-palette-workbench');
  const picker = workbench.getByRole('group', { name: 'Custom categorical colors' });
  await picker.getByRole('button', { name: 'Sky 60', exact: true }).click();
  await workbench.getByRole('button', { name: 'Copy palette' }).click();

  const copiedPalette = '--df-color-dataVisualization-categorical-default-sky';
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(copiedPalette);
  await expect(page.locator('df-demo-toast-container .df-toast-success')).toHaveText(`Copied ${copiedPalette}`);
});

test('custom palette preview shows copyable selections beside the chart', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  for (const [width, colorScheme] of [
    [375, 'light'],
    [1280, 'dark']
  ] as const) {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ colorScheme });
    await page.goto(builderRoute);
    await expect(page.locator('[ngh]')).toHaveCount(0);
    const panel = page.locator('df-demo-palette-workbench .example-panel');
    const picker = page.getByRole('group', { name: 'Custom categorical colors' });
    const chart = panel.locator('df-demo-palette-chart');
    await expect(panel).toHaveCSS('background-color', 'rgb(250, 250, 250)');
    await expect(panel.getByLabel('Chart type')).toBeVisible();
    await expect(panel.getByRole('button', { name: 'Copy palette' })).toBeDisabled();
    await expect(chart).toHaveCount(0);
    await expect(panel).toContainText('Select colors to preview the chart.');

    await picker.getByRole('button', { name: 'Sky 60', exact: true }).click();
    await picker.getByRole('button', { name: 'Violet 60', exact: true }).click();
    const swatches = panel.getByRole('group', { name: 'Selected custom palette colors' }).locator('.example-swatch');
    await expect(swatches).toHaveCount(2);
    await expect(swatches.first()).toHaveAttribute(
      'aria-label',
      'Copy 1. Sky 60: --df-color-dataVisualization-categorical-default-sky'
    );
    const pickerColor = await picker
      .getByRole('button', { name: 'Sky 60', exact: true })
      .evaluate((element) => getComputedStyle(element).backgroundColor);
    await expect(swatches.first()).toHaveCSS('background-color', pickerColor);
    await swatches.first().click();
    await expect
      .poll(() => page.evaluate(() => navigator.clipboard.readText()))
      .toBe('--df-color-dataVisualization-categorical-default-sky');
    const before = await canvasSignature(chart);
    await panel.getByLabel('Chart type').selectOption('pie');
    await expect.poll(() => canvasSignature(chart)).not.toEqual(before);
    await expect(page.getByRole('list', { name: 'Chart contrast guidance' })).toBeVisible();
    const controlsBounds = await panel.locator('.example-controls').boundingBox();
    const chartBounds = await chart.boundingBox();
    if (!controlsBounds || !chartBounds) throw new Error('Custom preview must be visible');
    if (width < 992) {
      expect(chartBounds.y).toBeGreaterThanOrEqual(controlsBounds.y + controlsBounds.height);
    } else {
      expect(chartBounds.x).toBeGreaterThanOrEqual(controlsBounds.x + controlsBounds.width);
    }
    await picker.getByRole('button', { name: 'Sky 60', exact: true }).click();
    await expect(swatches).toHaveCount(1);
    await expect(swatches.first()).toHaveAttribute(
      'aria-label',
      'Copy 1. Violet 60: --df-color-dataVisualization-categorical-default-tip'
    );
    await page.getByRole('button', { name: 'Clear selection' }).click();
    await expect(chart).toHaveCount(0);
    await expect(panel.getByRole('button', { name: 'Copy palette' })).toBeDisabled();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test('custom palette order updates the selector, preview, chart and copied values', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(builderRoute);
    const picker = page.getByRole('group', { name: 'Custom categorical colors' });
    const panel = page.locator('section[aria-labelledby="palette-creation"] .example-panel');
    const selected = panel.getByRole('group', { name: 'Selected custom palette colors' });
    const chart = panel.locator('df-demo-palette-chart');
    for (const name of ['Sky 60', 'Violet 60', 'Teal 50']) {
      await picker.getByRole('button', { name, exact: true }).click();
    }

    await expect(selected.getByRole('button', { name: 'Move Sky 60 up' })).toBeDisabled();
    await expect(selected.getByRole('button', { name: 'Move Teal 50 down' })).toBeDisabled();
    const moveUp = selected.getByRole('button', { name: 'Move Violet 60 up' });
    await expect(moveUp).toHaveCSS('transition-duration', '0s');
    await moveUp.focus();
    await moveUp.evaluate((button) => button.scrollIntoView({ block: 'start' }));
    const scrollBeforeMove = await page.evaluate(() => window.scrollY);
    await moveUp.press('Enter');
    await expect(moveUp).toBeDisabled();
    await expect(selected.getByRole('button', { name: 'Move Violet 60 down' })).toBeFocused();
    expect(await page.evaluate(() => window.scrollY)).toBe(scrollBeforeMove);
    await expect(page.getByRole('tooltip')).toHaveCount(0);
    await expect(panel.locator('[aria-live="polite"]')).toHaveText('Violet 60 moved to position 1 of 3');
    await expect(picker.getByRole('button', { name: 'Violet 60', exact: true })).toHaveText('1');
    await expect(picker.getByRole('button', { name: 'Sky 60', exact: true })).toHaveText('2');
    await expect(selected.locator('.custom-palette-name')).toHaveText(['Violet 60', 'Sky 60', 'Teal 50']);
    await expect(chart.locator('tbody th')).toHaveText(['Violet 60', 'Sky 60', 'Teal 50']);
    await expect(panel.getByRole('list', { name: 'Chart legend' }).locator('li')).toContainText([
      'Violet 60',
      'Sky 60',
      'Teal 50'
    ]);
    await panel.getByRole('button', { name: 'Copy palette' }).click();
    await expect
      .poll(() => page.evaluate(() => navigator.clipboard.readText()))
      .toBe(
        '--df-color-dataVisualization-categorical-default-tip, --df-color-dataVisualization-categorical-default-sky, --df-color-dataVisualization-categorical-teal-50'
      );

    await selected.getByRole('button', { name: 'Move Violet 60 down' }).click();
    await expect(selected.locator('.custom-palette-name')).toHaveText(['Sky 60', 'Violet 60', 'Teal 50']);
    await selected.getByRole('button', { name: 'Move Violet 60 down' }).click();
    await expect(selected.getByRole('button', { name: 'Move Violet 60 down' })).toBeDisabled();
    await expect(selected.getByRole('button', { name: 'Move Violet 60 up' })).toBeFocused();
    await picker.getByRole('button', { name: 'Violet 60', exact: true }).click();
    await expect(picker.getByRole('button', { name: 'Teal 50', exact: true })).toHaveText('2');
    await picker.getByRole('button', { name: 'Sky 60', exact: true }).click();
    await expect(selected.getByRole('button', { name: 'Move Teal 50 up' })).toBeDisabled();
    await expect(selected.getByRole('button', { name: 'Move Teal 50 down' })).toBeDisabled();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test('filled chart mitigations update feedback and keep a visible legend', async ({ page }) => {
  await page.goto(builderRoute);
  await expect(page.locator('[ngh]')).toHaveCount(0);
  await page
    .getByRole('group', { name: 'Custom categorical colors' })
    .getByRole('button', { name: 'Canary 60', exact: true })
    .click();
  const alert = page.locator('df-alert.validation');
  const chart = page.locator('.example-panel df-demo-palette-chart');
  const legend = page.getByRole('list', { name: 'Chart legend' });
  const expectLegendBelowChart = async () => {
    await expect(legend).toBeVisible();
    await expect(legend).toContainText('Canary 60');
    const chartBounds = await chart.boundingBox();
    const legendBounds = await legend.boundingBox();
    if (!chartBounds || !legendBounds) throw new Error('Chart and legend must be visible');
    expect(legendBounds.y).toBeGreaterThanOrEqual(chartBounds.y + chartBounds.height);
  };
  await expect(alert).toContainText('Limited contrast');
  await expectLegendBelowChart();
  await expect(legend.locator('svg rect')).toHaveCount(1);
  const before = await canvasSignature(chart);
  await page.getByLabel('Show category labels and values', { exact: true }).check();
  await expect.poll(() => canvasSignature(chart)).not.toEqual(before);
  await expect(alert).toContainText('Needs attention');
  await page.getByLabel('Show category labels and values', { exact: true }).uncheck();
  await expect(alert.getByRole('button')).toHaveCount(0);
  await expect(alert).toContainText(
    'To preview this mitigation, select the checkbox above: Add contrasting boundaries'
  );
  await page.getByLabel('Add contrasting boundaries', { exact: true }).check();
  await expect(page.getByLabel('Add contrasting boundaries', { exact: true })).toBeChecked();
  await expect(alert).toContainText('Contrasting boundaries');
  for (const type of ['pie', 'area', 'line', 'scatter'] as const) {
    await page.getByLabel('Chart type').selectOption(type);
    await expectLegendBelowChart();
    const shape = { pie: 'path', area: 'polygon', line: 'line', scatter: 'circle' }[type];
    await expect(legend.locator(`svg ${shape}`)).toHaveCount(1);
    await expect(legend.locator('rect')).toHaveCount(0);
    await expect(alert).toContainText(
      type === 'pie' || type === 'area' ? 'Mitigated with additional cues' : 'Needs attention'
    );
  }
});

test('custom palette guidance summarizes chart compatibility and global issues', async ({ page }) => {
  await page.goto(builderRoute);
  await expect(page.locator('[ngh]')).toHaveCount(0);
  const picker = page.getByRole('group', { name: 'Custom categorical colors' });
  const guidance = page.getByRole('list', { name: 'Chart contrast guidance' });
  await expect(guidance).toHaveCount(0);
  await picker.getByRole('button', { name: 'Sky 60', exact: true }).click();
  await expect(guidance.getByRole('listitem')).toHaveCount(5);
  await expect(page.locator('df-alert.validation')).toContainText('No issue detected by these checks');
  for (const color of ['Teal 50', 'Violet 60']) {
    await picker.getByRole('button', { name: color, exact: true }).click();
  }
  await expect(guidance.getByRole('listitem')).toHaveText([
    'Bar charts no issue detected by these checks',
    'Pie charts needs additional contrast or non-color cues',
    'Area charts no issue detected by these checks',
    'Line charts needs additional contrast or non-color cues',
    'Scatter points needs additional contrast or non-color cues'
  ]);
  const alert = page.locator('df-alert.validation');
  await expect(alert).toContainText('No issue detected by these checks');
  await page.getByLabel('Chart type').selectOption('pie');
  await expect(alert.filter({ hasText: 'Neighboring pie slices' })).toBeVisible();
  await page.getByLabel('Chart type').selectOption('line');
  const chart = page.locator('.example-panel df-demo-palette-chart');
  const beforeMarkers = await canvasSignature(chart);
  await page.getByLabel('Use distinct markers', { exact: true }).check();
  await expect.poll(() => canvasSignature(chart)).not.toEqual(beforeMarkers);
  await expect(alert).toContainText('Mitigated with additional cues');
  await page.getByLabel('Use distinct markers', { exact: true }).uncheck();
  await expect(alert).toContainText('Needs attention');
  await page.getByLabel('Chart type').selectOption('scatter');
  await expect(alert).toContainText('potentially difficult to distinguish');
  await page.getByLabel('Add contrasting boundaries', { exact: true }).check();
  await expect(alert).toContainText('Needs attention');
  await expect(alert).not.toContainText('pie slices');
  await page.getByLabel('Chart type').selectOption('line');
  await expect(alert).toContainText('Needs attention');
  await page.getByRole('button', { name: 'Clear selection' }).click();
  await expect(guidance).toHaveCount(0);
  await expect(alert).toHaveCount(0);
});

test('line markers and halos update the legend without hiding remaining warnings', async ({ page }) => {
  await page.goto(builderRoute);
  await expect(page.locator('[ngh]')).toHaveCount(0);
  const picker = page.getByRole('group', { name: 'Custom categorical colors' });
  for (const name of ['Sky 60', 'Violet 60']) {
    await picker.getByRole('button', { name, exact: true }).click();
  }
  await page.getByLabel('Chart type').selectOption('line');
  await expect(page.locator('.example-controls').getByRole('checkbox')).toHaveCount(3);
  const markers = page.getByLabel('Use distinct markers', { exact: true });
  const alert = page.locator('df-alert.validation');
  await expect(alert).toContainText('Needs attention');
  const legend = page.getByRole('list', { name: 'Chart legend' });
  await expect(legend.locator('svg line')).toHaveCount(2);
  await expect(legend.locator('rect')).toHaveCount(0);
  const chart = page.locator('.example-panel df-demo-palette-chart');
  const before = await canvasSignature(chart);
  await markers.check();
  await expect.poll(() => canvasSignature(chart)).not.toEqual(before);
  await expect(alert).toContainText('Mitigated with additional cues');
  const legendMarkers = legend.locator('svg path');
  await expect(legendMarkers).toHaveCount(2);
  await expect(legend.locator('svg line')).toHaveCount(2);
  expect(await legendMarkers.nth(0).getAttribute('d')).not.toBe(await legendMarkers.nth(1).getAttribute('d'));
  await markers.uncheck();
  await expect(legendMarkers).toHaveCount(0);
  await expect(legend.locator('svg line')).toHaveCount(2);
  await expect(alert).toContainText('Needs attention');
  await markers.check();
  await expect(alert).toContainText('Mitigated with additional cues');
  await picker.getByRole('button', { name: 'Canary 60', exact: true }).click();
  const surfaceAlert = alert.filter({ hasText: 'Limited contrast' });
  await expect(surfaceAlert).toContainText('Needs attention');
  const rows = await chart.locator('tbody tr').count();
  const beforeHalos = await canvasSignature(chart);
  await page.getByLabel('Add contrasting line halos', { exact: true }).focus();
  await page.keyboard.press('Space');
  await expect(page.getByLabel('Add contrasting line halos', { exact: true })).toBeChecked();
  await expect(surfaceAlert).toContainText('Mitigated with additional cues');
  await expect.poll(() => canvasSignature(chart)).not.toEqual(beforeHalos);
  await expect(chart.locator('tbody tr')).toHaveCount(rows);
  await expect(legend.locator('svg line')).toHaveCount(6);
  await page.getByLabel('Chart type').selectOption('scatter');
  await expect(markers).toHaveCount(0);
  await expect(legend.locator('svg line')).toHaveCount(0);
  await expect(legend.locator('svg circle')).toHaveCount(3);
  await expect(alert.filter({ hasText: 'Limited contrast' })).toContainText('Needs attention');
});

test('scatter shapes and outlines can be applied independently in both themes', async ({ page }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await page.setViewportSize({ width: colorScheme === 'light' ? 375 : 1280, height: 900 });
    await page.goto(builderRoute);
    const picker = page.getByRole('group', { name: 'Custom categorical colors' });
    for (const name of ['Sky 60', 'Violet 60', 'Canary 60', 'Pumpkin 30']) {
      await picker.getByRole('button', { name, exact: true }).click();
    }
    await page.getByLabel('Chart type').selectOption('scatter');
    const identity = page.locator('df-alert.validation').filter({ hasText: 'pairwise color check' });
    await expect(identity).toContainText('Needs attention');
    const chart = page.locator('.example-panel df-demo-palette-chart');
    const before = await canvasSignature(chart);
    await expect(identity.getByRole('button')).toHaveCount(0);
    await expect(identity).toContainText(
      'To preview this mitigation, select the checkbox above: Use distinct point shapes'
    );
    await page.getByLabel('Use distinct point shapes', { exact: true }).check();
    await expect(page.getByLabel('Use distinct point shapes', { exact: true })).toBeChecked();
    await expect(identity).toContainText('Mitigated with additional cues');
    await expect.poll(() => canvasSignature(chart)).not.toEqual(before);
    const legend = page.getByRole('list', { name: 'Chart legend' });
    const paths = legend.locator('svg path');
    await expect(paths).toHaveCount(4);
    expect(await paths.nth(0).getAttribute('d')).not.toBe(await paths.nth(1).getAttribute('d'));
    const surface = page.locator('df-alert.validation').filter({ hasText: 'Limited contrast' });
    await expect(surface).toContainText('Needs attention');
    await page.getByLabel('Add contrasting boundaries', { exact: true }).check();
    await expect(surface).toContainText('Mitigated with additional cues');
    await page.getByLabel('Use distinct point shapes', { exact: true }).uncheck();
    await expect(identity).toContainText('Needs attention');
    await expect(surface).toContainText('Mitigated with additional cues');
    await expect(legend.locator('svg circle')).toHaveCount(4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      colorScheme === 'light' ? 375 : 1280
    );
  }
});

test('pie and area labels do not conceal unresolved boundary findings', async ({ page }) => {
  await page.goto(builderRoute);
  const picker = page.getByRole('group', { name: 'Custom categorical colors' });
  for (const name of ['Sky 60', 'Violet 60']) {
    await picker.getByRole('button', { name, exact: true }).click();
  }
  const chart = page.locator('.example-panel df-demo-palette-chart');
  const rawChecks = page.getByRole('list', { name: 'Chart contrast guidance' });
  await expect(rawChecks).toHaveCount(1);
  const rawText = await rawChecks.allTextContents();
  for (const type of ['pie', 'area']) {
    await page.getByLabel('Chart type').selectOption(type);
    await page.getByLabel('Show category labels and values', { exact: true }).uncheck();
    await page.getByLabel('Add contrasting boundaries', { exact: true }).uncheck();
    const identity = page.locator('df-alert.validation').filter({ hasText: 'pairwise color check' });
    const boundary = page.locator('df-alert.validation').filter({ hasText: 'Neighboring' });
    const beforeLabels = await canvasSignature(chart);
    await page.getByLabel('Show category labels and values', { exact: true }).check();
    await expect.poll(() => canvasSignature(chart)).not.toEqual(beforeLabels);
    await expect(identity).toContainText('Mitigated with additional cues');
    await expect(boundary).toContainText('Needs attention');
    const beforeBoundaries = await canvasSignature(chart);
    await page.getByLabel('Add contrasting boundaries', { exact: true }).check();
    await expect.poll(() => canvasSignature(chart)).not.toEqual(beforeBoundaries);
    await expect(boundary).toContainText('Mitigated with additional cues');
    await expect(rawChecks).toHaveText(rawText);
    await page.getByLabel('Add contrasting boundaries', { exact: true }).uncheck();
    await expect(boundary).toContainText('Needs attention');
  }
});

test('palette examples switch chart type and palette', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(palettesRoute);
    await expect(page.locator('[ngh]')).toHaveCount(0);
    const diverging = page.locator('section[aria-labelledby="diverging-palettes"] .example-panel');
    await expect(diverging.getByLabel('Diverging palette').locator('option')).toHaveText([
      'Value increase',
      'Value Decrease',
      'Success to critical'
    ]);
    await expect(diverging.locator('.example-swatches + p')).toHaveCount(0);
    for (const [section, typeLabel, paletteLabel, nextType, expectedLabel, nextPalette] of [
      [
        'sequential-palettes',
        'Sequential chart type',
        'Sequential palette',
        'bubble',
        'Demand by occupancy and ADR sequential bubble chart',
        1
      ],
      [
        'diverging-palettes',
        'Diverging chart type',
        'Diverging palette',
        'heatmap',
        'Revenue variance by region and quarter diverging heatmap',
        1
      ]
    ] as const) {
      const panel = page.locator(`section[aria-labelledby="${section}"] .example-panel`);
      const chart = panel.locator('df-demo-palette-chart');
      await expect(chart.locator('canvas').first()).toBeAttached();
      const before = await canvasSignature(chart);
      const palette = panel.getByLabel(paletteLabel);
      const swatch = panel.locator('.example-swatch').first();
      const previousToken = await swatch.getAttribute('title');
      await palette.selectOption({ index: nextPalette });
      await expect.poll(() => canvasSignature(chart)).not.toEqual(before);
      await expect(swatch).not.toHaveAttribute('title', previousToken!);
      const selectedToken = await swatch.getAttribute('title');
      expect(selectedToken).toBeTruthy();
      await swatch.click();
      await expect
        .poll(() => page.evaluate(() => navigator.clipboard.readText()))
        .toBe(selectedToken!.replace('Project extension: ', ''));
      await panel.getByLabel(typeLabel).selectOption(nextType);
      await expect(chart.getByRole('img')).toHaveAttribute('aria-label', expectedLabel);
      await expect(chart.locator('tbody tr').first()).toBeAttached();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test('semantic example selector displays one chart at a time', async ({ page }) => {
  for (const width of [375, 1400, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(palettesRoute);
    await expect(page.locator('[ngh]')).toHaveCount(0);
    const example = page.locator('df-demo-semantic-colors');
    const selector = example.getByLabel('Semantic chart type');
    const chart = example.locator('df-demo-palette-chart');
    await expect(selector.locator('option')).toHaveCount(3);
    for (const [name, label, description] of [
      [
        'Service level (line)',
        'Daily service level with Friday highlighted in semantic red because it fell below the SLA target of 90 percent',
        'The red marker identifies the single day that fell below the published SLA target.'
      ],
      [
        'Bookings (bar)',
        'Monthly booking changes with the negative result highlighted in semantic red',
        'Ordinary monthly booking changes use categorical blue; the negative change is highlighted in semantic red.'
      ],
      [
        'Travel (line)',
        'Travel measure trends with below-target arrivals highlighted in semantic red',
        'Travel measures use categorical colors; semantic red identifies the below-target arrivals series.'
      ]
    ]) {
      await selector.selectOption({ label: name });
      await expect(chart).toHaveCount(1);
      await expect(chart.getByRole('img')).toHaveAttribute('aria-label', label);
      await expect(chart.locator('table caption')).toHaveText(`${label} data`);
      await expect
        .poll(async () => {
          const describedBy = await chart.getByRole('img').getAttribute('aria-describedby');
          return !!describedBy && describedBy === (await chart.locator('table').getAttribute('id'));
        })
        .toBe(true);
      await expect(example.locator('.example-chart p')).toHaveText(description);
      const bounds = await chart.boundingBox();
      expect(bounds).not.toBeNull();
      if (!bounds) throw new Error('Semantic chart must be visible');
      expect(bounds.width).toBeGreaterThan(0);
      expect(bounds.x + bounds.width).toBeLessThanOrEqual(width);
    }
  }
});

test('semantic and neutral examples use the selected shade and chart on white', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await page.goto(palettesRoute);
    await expect(page.locator('[ngh]')).toHaveCount(0);
    for (const [component, paletteLabel, shade, typeLabel, chartType, selectedToken] of [
      [
        'df-demo-semantic-colors',
        'Semantic palette',
        'Negative 80',
        'Semantic chart type',
        'Bookings (bar)',
        '--df-color-dataVisualization-semantic-negative-80'
      ],
      [
        'df-demo-neutral-colors',
        'Neutral palette',
        'Neutral 30',
        'Neutral chart type',
        'Pie',
        '--df-color-dataVisualization-categorical-neutral-30'
      ]
    ]) {
      const panel = page.locator(`${component} .example-panel`);
      const chart = panel.locator('df-demo-palette-chart');
      await expect(panel).toHaveCSS('background-color', 'rgb(250, 250, 250)');
      await expect(chart.locator('canvas').first()).toBeAttached();
      const before = await canvasSignature(chart);
      await panel.getByLabel(paletteLabel).selectOption({ label: shade });
      await expect.poll(() => canvasSignature(chart)).not.toEqual(before);
      const swatch = panel.getByRole('button', { name: `Copy ${selectedToken}` });
      await swatch.click();
      await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(selectedToken);
      await panel.getByLabel(typeLabel).selectOption({ label: chartType });
      await expect(chart.locator('tbody tr').first()).toBeAttached();
    }
    for (const panel of await page.locator('.example-panel').all()) {
      const pixel = await panel
        .locator('canvas')
        .first()
        .evaluate((canvas: HTMLCanvasElement) => Array.from(canvas.getContext('2d')!.getImageData(0, 0, 1, 1).data));
      expect(pixel).toEqual([255, 255, 255, 255]);
    }
  }
});

test('example headings and controls sit outside and beside the charts responsively', async ({ page }) => {
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(palettesRoute);
    await expect(page.locator('[ngh]')).toHaveCount(0);
    const panels = page.locator('.example-panel');
    await expect(panels).toHaveCount(5);
    for (const panel of await panels.all()) {
      await expect(panel.locator('h3')).toHaveCount(0);
      await expect(panel.locator('xpath=preceding-sibling::*[1]')).toHaveText(/ example$/);
      const controls = await panel.locator('.example-controls').boundingBox();
      const chart = await panel.locator('df-demo-palette-chart').boundingBox();
      expect(controls).not.toBeNull();
      expect(chart).not.toBeNull();
      if (!controls || !chart) throw new Error('Example controls and chart must be visible');
      if (width < 992) {
        expect(chart.y).toBeGreaterThanOrEqual(controls.y + controls.height);
      } else {
        expect(chart.x).toBeGreaterThanOrEqual(controls.x + controls.width);
      }
      const swatch = panel.locator('.example-swatch').first();
      const swatchBounds = await swatch.boundingBox();
      expect(swatchBounds?.width).toBeLessThanOrEqual(24);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test('semantic chart legends do not overlap axis titles', async ({ page }) => {
  await page.addInitScript(() => {
    const labels: Record<string, string> = {
      'Service level': 'legendOne',
      'Below SLA': 'legendTwo',
      'SLA attainment (%)': 'axis',
      Data: 'legendOne',
      'Semantic data': 'legendTwo',
      'Monthly change (%)': 'axis'
    };
    const fillText = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (text, x, y, maxWidth) {
      const chart = this.canvas.closest('df-demo-semantic-colors df-demo-palette-chart');
      const key = labels[text];
      if (chart instanceof HTMLElement && key) {
        const transform = this.getTransform();
        const metrics = this.measureText(text);
        const baseline = transform.b * x + transform.d * y + transform.f;
        const top = baseline - metrics.actualBoundingBoxAscent * transform.d;
        const bottom = baseline + metrics.actualBoundingBoxDescent * transform.d;
        const previousTop = Number(chart.dataset[`${key}Top`] ?? Infinity);
        if (top < previousTop) {
          chart.dataset[`${key}Top`] = String(top);
          chart.dataset[`${key}Bottom`] = String(bottom);
        }
      }
      if (maxWidth === undefined) fillText.call(this, text, x, y);
      else fillText.call(this, text, x, y, maxWidth);
    };
  });

  for (const width of [375, 1400, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(palettesRoute);
    await expect(page.locator('[ngh]')).toHaveCount(0);
    const example = page.locator('df-demo-semantic-colors');
    const chart = example.locator('df-demo-palette-chart');
    for (const name of ['Service level', 'Bookings']) {
      if (name === 'Bookings') {
        await chart.evaluate((element) => {
          delete (element as HTMLElement).dataset['axisTop'];
          delete (element as HTMLElement).dataset['legendOneBottom'];
          delete (element as HTMLElement).dataset['legendTwoBottom'];
          delete (element as HTMLElement).dataset['legendOneTop'];
          delete (element as HTMLElement).dataset['legendTwoTop'];
        });
        await example.getByLabel('Semantic chart type').selectOption({ label: `${name} (bar)` });
      }
      await expect.poll(() => chart.getAttribute('data-axis-top')).not.toBeNull();
      await expect.poll(() => chart.getAttribute('data-legend-one-bottom')).not.toBeNull();
      await expect.poll(() => chart.getAttribute('data-legend-two-bottom')).not.toBeNull();
      const spacing = await chart.evaluate((element) => {
        const { axisTop, legendOneBottom, legendTwoBottom } = (element as HTMLElement).dataset;
        return Number(axisTop) - Math.max(Number(legendOneBottom), Number(legendTwoBottom));
      });
      expect(spacing).toBeGreaterThanOrEqual(8);
    }
  }
});

for (const media of ['xs', 'xxl'] as const) {
  test(`palette workbench renders nonblank charts at ${media}`, async ({ page, setView }, testInfo) => {
    await setView({ media, height: 900 });
    await page.goto(palettesRoute);
    await expect(page.locator('[ngh]')).toHaveCount(0);
    const workbench = page.locator('df-demo-palette-workbench');
    const sequentialData = workbench.locator(
      'section[aria-labelledby="sequential-palettes"] df-demo-palette-chart table'
    );
    const knownSequentialCell = sequentialData.locator('tbody tr').filter({ hasText: 'Mon / Jan' });
    await expect(knownSequentialCell).toHaveCount(1);
    await expect(knownSequentialCell.locator('td').last()).toHaveText('44%');
    await workbench.getByLabel('Diverging chart type').selectOption('heatmap');
    const heatmap = workbench.locator('section[aria-labelledby="diverging-palettes"] df-demo-palette-chart');
    await expect(heatmap.getByRole('img')).toHaveAttribute(
      'aria-label',
      'Revenue variance by region and quarter diverging heatmap'
    );
    const dataTable = heatmap.locator('table');
    await expect(dataTable.locator('tbody tr')).toHaveCount(20);
    const knownCell = dataTable.locator('tbody tr').filter({ hasText: 'EMEA / Q1' });
    await expect(knownCell).toHaveCount(1);
    await expect(knownCell.locator('td')).toHaveText(['Series 1', '8%']);
    await expect(knownCell.locator('th')).toHaveText('EMEA / Q1');
    await page.goto(builderRoute);
    await expect(workbench.locator('h2')).toHaveText(sections);
    await workbench
      .getByRole('group', { name: 'Custom categorical colors' })
      .getByRole('button', { name: 'Sky 60', exact: true })
      .click();
    await expect(workbench.locator('df-demo-palette-chart')).toHaveCount(1);

    for (const [index, section] of (await workbench.locator('section').all()).entries()) {
      await section.locator('h2, h3').first().scrollIntoViewIfNeeded();
      for (const chart of await section.locator('df-demo-palette-chart').all()) {
        await expect
          .poll(() =>
            chart.evaluate((element) => {
              return [...element.querySelectorAll('canvas')].some((canvas) => {
                const pixels = canvas.getContext('2d')?.getImageData(0, 0, canvas.width, canvas.height).data;
                if (!pixels) return false;
                const colors = new Set<string>();
                for (let offset = 0; offset < pixels.length; offset += 400) {
                  if (pixels[offset + 3]) colors.add(`${pixels[offset]},${pixels[offset + 1]},${pixels[offset + 2]}`);
                }
                return colors.size > 3;
              });
            })
          )
          .toBe(true);
      }
      await page.screenshot({ path: testInfo.outputPath(`section-${index}.png`) });
    }
  });
}
