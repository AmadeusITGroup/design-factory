import { expect, type Locator } from '@playwright/test';
import { AgGridPO } from '@design-factory/page-objects';
import { test } from '../../test';

const waitForAgGrids = async (section: Locator, count: number = 1) => {
  for (let index = 0; index < count; index++) {
    await expect(new AgGridPO(section, index).locatorRoot).toBeVisible();
  }
};

/**
 * Expands a row in the table given the text of the row.
 * @param tablePO The page object of the table
 * @param text The text of the row to expand
 * @param rowNumber In case more than one row contains the text, is the row number to expand. Default is 0.
 * */
const expandRow = async (tablePO: AgGridPO, text: string, rowNumber: number = 0) => {
  await tablePO.getLocatorRowByText(text).nth(rowNumber).locator('.df-table-expand-icon').click();
};

const getTableState = async (tablePO: AgGridPO) => {
  return await tablePO.locatorRoot.evaluate((rootNode: HTMLElement) => {
    const columns = Array.from(rootNode.querySelectorAll('.ag-header-container .ag-header-cell-label')).map((cell) =>
      cell.textContent?.trim()
    );
    const allRows = Array.from(rootNode.querySelectorAll('.ag-row')).map((row) => {
      return {
        isExpanded: row.querySelector('.fa-light.df-table-expand-icon.fa-chevron-down') !== null,
        isExpandable: row.querySelector('.fa-light.df-table-expand-icon') !== null,
        text: Array.from(row.querySelectorAll('.ag-cell-value'))
          .map((cell) => cell.textContent?.trim())
          .join('')
      };
    });
    const rows = allRows.filter((row) => !row.text.startsWith('Expanded make from'));
    const expandedRows = allRows.filter((row) => row.text.startsWith('Expanded make from'));
    return { columns, rows, expandedRows };
  });
};

const setItemsPerPage = async (exampleLocator: Locator, items: 2 | 4 | 5 | 10 | 15) => {
  await exampleLocator.getByLabel('Items per page', { exact: true }).selectOption({ label: String(items) });
};

const ROWS_DEMO = [
  { isExpanded: false, isExpandable: false, text: 'ToyotaCelica35000' },
  { isExpanded: false, isExpandable: true, text: 'FordMondeo32000' },
  { isExpanded: false, isExpandable: false, text: 'VWNone10000' },
  { isExpanded: false, isExpandable: true, text: 'VW1None10000' },
  { isExpanded: false, isExpandable: false, text: 'VW2None10000' },
  { isExpanded: false, isExpandable: false, text: 'VW3None10000' }
];
const ROWS_DEMO_EXPANDED = [
  { isExpanded: false, isExpandable: false, text: 'Expanded make from Ford' },
  { isExpanded: false, isExpandable: false, text: 'Expanded make from VW1' }
];
const COLUMNS_DEMO = ['', '', 'Make', 'Model', 'Price'];

test.describe('table examples', () => {
  for (const variant of ['basic', 'borderless', 'striped']) {
    for (const theme of ['light', 'dark'] as const) {
      test(`${variant} (${theme}) @legacy`, async ({ page, snapshot, setView }) => {
        await setView({ media: 'md', theme });
        await page.goto(`/table/${variant}`);
        await snapshot.expect({ crop: { target: page.locator(`e2e-tables-${variant}`), padding: 8 }, suffix: variant });
      });
    }
  }

  for (const variant of [
    'basic',
    'borderless',
    'captions',
    'hoverable',
    'head',
    'small',
    'striped',
    'responsive',
    'expandable'
  ]) {
    test(`${variant} axe @legacy`, async ({ page, axe }) => {
      const selector = `e2e-tables-${variant}`;
      await page.goto(`/table/${variant}`);
      await expect(page.locator(selector)).toBeVisible();
      await axe({ selector });
    });
  }
});

test.describe('AG Grid tables', () => {
  for (const variant of ['advanced', 'zebra']) {
    for (const theme of ['light', 'dark'] as const) {
      test(`${variant} (${theme}) @legacy`, async ({ page, snapshot, setView }) => {
        // Zebra shows two stacked grids; the crop needs room below the second grid.
        await setView({ media: 'md', theme, height: variant === 'zebra' ? 800 : undefined });
        await page.goto(`/table/ag-grid/${variant}`);
        const target = page.locator(`e2e-tableaggrid-${variant}`);
        await waitForAgGrids(target, variant === 'zebra' ? 2 : 1);
        await snapshot.expect({ crop: { target, padding: 8 }, suffix: variant });
      });
    }
  }

  // One test per demo: analyzing all the AG Grid demos of the page in a single test can exceed the test timeout.
  const demos = [
    'interactive',
    'sorting',
    'selectable',
    'filtering',
    'expandable',
    'pagination',
    'hidecolumn',
    'advanced',
    'globalsearch',
    'inlineediting',
    'card',
    'zebra'
  ];

  for (const demo of demos) {
    test(`${demo} axe @legacy`, async ({ page, setView, axe }) => {
      await page.goto(`/table/ag-grid/${demo}`);
      const selector = `e2e-tableaggrid-${demo}`;
      await waitForAgGrids(page.locator(selector), demo === 'zebra' ? 2 : 1);
      // Axe marks empty pinned row groups and contrast under the grid's overlapping layers for manual review.
      const ignoreIncomplete = ['aria-required-children', 'color-contrast'];
      // The filtering gridcells manage focus; the inputs and buttons inside them are the pointer targets.
      if (demo === 'filtering') {
        ignoreIncomplete.push('target-size');
      }
      await axe({ selector, ignoreIncomplete });
      await setView({ theme: 'dark' });
      await axe({ selector, ignoreIncomplete });
    });
  }
});

test.describe('advanced table interactions', () => {
  let exampleLocator: Locator;
  let tablePO: AgGridPO;

  test.beforeEach(async ({ page }) => {
    await page.goto('/table/ag-grid/advanced');
    exampleLocator = page.locator('e2e-tableaggrid-advanced');
    tablePO = new AgGridPO(exampleLocator);
    await waitForAgGrids(exampleLocator);
  });

  test('should switch to the next and previous page @legacy', async () => {
    const expectedState = {
      rows: ROWS_DEMO.slice(0, 2),
      columns: COLUMNS_DEMO,
      expandedRows: []
    };
    await expect.poll(async () => await getTableState(tablePO)).toStrictEqual(expectedState);

    await exampleLocator.locator('ngb-pagination').getByRole('link', { name: 'Next', exact: true }).click();
    expectedState.rows = ROWS_DEMO.slice(2, 4);
    await expect.poll(async () => await getTableState(tablePO)).toStrictEqual(expectedState);

    await exampleLocator.locator('ngb-pagination').getByRole('link', { name: 'Previous', exact: true }).click();
    expectedState.rows = ROWS_DEMO.slice(0, 2);
    await expect.poll(async () => await getTableState(tablePO)).toStrictEqual(expectedState);
  });

  test('should switch to the pages when 5 items per page @legacy', async () => {
    await setItemsPerPage(exampleLocator, 5);
    const expectedState = {
      rows: ROWS_DEMO.slice(0, 5),
      columns: COLUMNS_DEMO,
      expandedRows: []
    };
    await expect.poll(async () => await getTableState(tablePO)).toStrictEqual(expectedState);

    await exampleLocator.locator('ngb-pagination').getByRole('link', { name: 'Next', exact: true }).click();
    expectedState.rows = ROWS_DEMO.slice(5, 6);
    await expect.poll(async () => await getTableState(tablePO)).toStrictEqual(expectedState);

    await exampleLocator.locator('ngb-pagination').getByRole('link', { name: 'Previous', exact: true }).click();
    expectedState.rows = ROWS_DEMO.slice(0, 5);
    await expect.poll(async () => await getTableState(tablePO)).toStrictEqual(expectedState);
  });

  test('should jump to a page using the page number input @legacy', async () => {
    const pageInput = exampleLocator.getByRole('textbox', { name: 'Page number' });
    await expect(pageInput).toHaveValue('1');

    await pageInput.fill('3');
    await pageInput.press('Enter');
    await expect.poll(async () => (await getTableState(tablePO)).rows).toEqual(ROWS_DEMO.slice(4, 6));

    await pageInput.fill('2');
    await pageInput.blur();
    await expect.poll(async () => (await getTableState(tablePO)).rows).toEqual(ROWS_DEMO.slice(2, 4));
  });

  test('should expand and collapse row @legacy', async () => {
    const expectedState = {
      rows: ROWS_DEMO.slice(0, 4).map((r) => ({ ...r })),
      columns: COLUMNS_DEMO,
      expandedRows: [] as typeof ROWS_DEMO_EXPANDED
    };
    await setItemsPerPage(exampleLocator, 4);
    await expect.poll(async () => await getTableState(tablePO)).toStrictEqual(expectedState);

    await expandRow(tablePO, 'Ford');
    expectedState.rows[1].isExpanded = true;
    expectedState.expandedRows = [ROWS_DEMO_EXPANDED[0]];
    await expect.poll(async () => await getTableState(tablePO)).toStrictEqual(expectedState);

    await expandRow(tablePO, 'VW1');
    expectedState.rows[1].isExpanded = false;
    expectedState.rows[3].isExpanded = true;
    expectedState.expandedRows = [ROWS_DEMO_EXPANDED[1]];
    await expect.poll(async () => await getTableState(tablePO)).toStrictEqual(expectedState);
  });

  test('should go to next page when a row is expanded @legacy', async () => {
    const expectedState = {
      rows: ROWS_DEMO.slice(0, 5).map((r) => ({ ...r })),
      columns: COLUMNS_DEMO,
      expandedRows: [ROWS_DEMO_EXPANDED[0]]
    };
    await setItemsPerPage(exampleLocator, 5);
    await expandRow(tablePO, 'Ford');
    expectedState.rows[1].isExpanded = true;
    await expect.poll(async () => await getTableState(tablePO)).toStrictEqual(expectedState);

    await exampleLocator.locator('ngb-pagination').getByRole('link', { name: 'Next', exact: true }).click();
    expectedState.rows = ROWS_DEMO.slice(5, 10);
    expectedState.expandedRows = [];
    await expect.poll(async () => await getTableState(tablePO)).toStrictEqual(expectedState);
  });

  test('should filter rows @legacy', async () => {
    await setItemsPerPage(exampleLocator, 5);
    await tablePO.locatorHeaderRow.nth(1).locator('input[type="text"][aria-label="Search"]').fill('VW');
    const expectedState = {
      rows: ROWS_DEMO.filter((row) => row.text.includes('VW')),
      columns: COLUMNS_DEMO,
      expandedRows: []
    };
    await expect.poll(async () => await getTableState(tablePO)).toStrictEqual(expectedState);
    await tablePO.locatorHeaderRow.nth(1).locator('input[type="text"][aria-label="Search"]').fill('NOTHINGINTHETABLE');
    expectedState.rows = [];
    await expect.poll(async () => await getTableState(tablePO)).toStrictEqual(expectedState);
  });

  test('should test AgGrid locators @legacy', async () => {
    const po = new AgGridPO(exampleLocator);

    await expect(po.locatorHeader).toHaveCount(1);
    await expect(po.locatorBody).toHaveCount(1);
    await expect(po.locatorHeaderRow).toHaveCount(2);
    await expect(po.locatorRow).toHaveCount(2);
    await expect(po.getLocatorHeaderCells()).toHaveCount(5);
    await expect(po.getLocatorCell()).toHaveCount(5);
  });
});
