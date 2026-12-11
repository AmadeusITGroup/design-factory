import type { Locator } from '@playwright/test';
import { BasePO } from './base.po';

export class AgGridPO extends BasePO {
  private readonly selectors = {
    header: '.ag-header-container',
    headerRow: '.ag-header-row',
    headerCell: '.ag-header-cell',
    body: '.ag-body',
    row: '.ag-row',
    cell: '.ag-cell'
  };

  /**
   * Gets the locators of the elements containing the header of the table
   */
  get locatorHeader(): Locator {
    return this.locatorRoot.locator(this.selectors.header);
  }

  /**
   * Gets the locator of the rows inside the header. There can be more than one row.
   */
  get locatorHeaderRow(): Locator {
    return this.locatorHeader.locator(this.selectors.headerRow);
  }

  /**
   * Gets the locator of the body of the table containing the data rows.
   */
  get locatorBody(): Locator {
    return this.locatorRoot.locator(this.selectors.body);
  }

  /**
   * Gets the locator of the rows inside the body. There can be more than one row.
   */
  get locatorRow(): Locator {
    return this.locatorBody.locator(this.selectors.row);
  }

  /**
   * Gets the locator of the cells inside the header. Inside each row, there are usually more than one cell.
   * @param headerRow The row number of the header. Default is 0.
   */
  getLocatorHeaderCells(headerRow: number = 0): Locator {
    return this.locatorHeaderRow.nth(headerRow).locator(this.selectors.headerCell);
  }

  /**
   * Gets the locator of the cells inside the body. Inside each row, there are usually more than one cell.
   * Keep in mind that the order of the rows shown by the browser might be different from the order in the DOM.
   * This is because how AgGrid handles collapsable rows.
   * @param rowNumber The row number of the body. Default is 0. This refers to the DOM row number which migh be not the
   * correct order shown by the browser.
   */
  getLocatorCell(rowNumber: number = 0): Locator {
    return this.locatorRow.nth(rowNumber).locator(this.selectors.cell);
  }

  /**
   * Gets the locator of the row inside the body that contains the text provided.
   * @param text The text that the row should contain.
   */
  getLocatorRowByText(text: string): Locator {
    return this.locatorBody.locator(`${this.selectors.row}:has(${this.selectors.cell}:has-text("${text}"))`);
  }

  override getComponentSelector(): string {
    return 'ag-grid-angular.df-table';
  }
}
