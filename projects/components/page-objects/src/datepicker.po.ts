import type { Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Gregorian date used to locate a day with the default English accessible label. */
export type DatepickerDate = {
  /** Full Gregorian year. */
  year: number;
  /** One-based month, from 1 (January) to 12 (December). */
  month: number;
  /** One-based day of the month. */
  day: number;
};

/** Shared locators for the ng-bootstrap-based datepicker, using English labels and Gregorian dates. */
export abstract class DatepickerPO extends BasePO {
  /** Returns the datepicker root selector. */
  override getComponentSelector(): string {
    return 'ngb-datepicker';
  }

  /** Displayed month grids, in DOM order. */
  get months(): Locator {
    return this.locatorRoot.getByRole('grid');
  }

  /** Locates a displayed month by zero-based index, independently of text direction. */
  month(index = 0): Locator {
    return this.months.nth(index);
  }

  /**
   * Locates a Gregorian date by its default English accessible label within one displayed month.
   * @param date - Date with a one-based month.
   * @param monthIndex - Zero-based displayed month index; defaults to the first month.
   */
  day(date: DatepickerDate, monthIndex = 0): Locator {
    const name = new Date(date.year, date.month - 1, date.day).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    return this.month(monthIndex).getByRole('gridcell', { name, exact: true });
  }

  /** Previous-month control, located by its default English accessible name. */
  get previousMonthButton(): Locator {
    return this.locatorRoot.getByRole('button', { name: 'Previous month', exact: true });
  }

  /** Next-month control, located by its default English accessible name. */
  get nextMonthButton(): Locator {
    return this.locatorRoot.getByRole('button', { name: 'Next month', exact: true });
  }
}

/**
 * Page object for DF's legacy ng-bootstrap datepicker, inline or inside an open popup.
 * Day and navigation locators assume the default English locale and Gregorian calendar.
 * @see https://design-factory.amadeus.net/components/datepicker-deprecated
 */
export class DfDatepickerPO extends DatepickerPO {}
