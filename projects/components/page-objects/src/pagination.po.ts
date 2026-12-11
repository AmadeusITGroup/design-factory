import type { Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared pagination navigation controls and numbered-page locators. */
export abstract class PaginationPO extends BasePO {
  protected abstract readonly selectors: {
    previousButtonLabel: string;
    nextButtonLabel: string;
    firstButtonLabel: string;
    lastButtonLabel: string;
    pageLinks: string;
    activePage: string;
  };

  /** Returns the CSS selector for the pagination root. */
  abstract override getComponentSelector(): string;

  /** Previous-page control, located by its default English accessible label. */
  get previousButton(): Locator {
    return this.locatorRoot.getByLabel(this.selectors.previousButtonLabel, { exact: true });
  }

  /** Next-page control, located by its default English accessible label. */
  get nextButton(): Locator {
    return this.locatorRoot.getByLabel(this.selectors.nextButtonLabel, { exact: true });
  }

  /** Optional first-page control, located by its default English accessible label. */
  get firstButton(): Locator {
    return this.locatorRoot.getByLabel(this.selectors.firstButtonLabel, { exact: true });
  }

  /** Optional last-page control, located by its default English accessible label. */
  get lastButton(): Locator {
    return this.locatorRoot.getByLabel(this.selectors.lastButtonLabel, { exact: true });
  }

  /** Styled page controls, including direction controls and ellipses. */
  get pageLinks(): Locator {
    return this.locatorRoot.locator(this.selectors.pageLinks);
  }

  /** Selected numbered-page control; absent in input variants. */
  get activePage(): Locator {
    return this.locatorRoot.locator(this.selectors.activePage);
  }

  /** Non-interactive ellipses marking omitted page ranges. */
  get ellipses(): Locator {
    return this.pageLinks.filter({ hasText: '...' });
  }

  /** Locates a numbered-page control by its label; matching depends on the implementation. */
  abstract pageLink(page: string): Locator;
}

export class DfPaginationLegacyPO extends PaginationPO {
  protected readonly selectors = {
    previousButtonLabel: 'Previous',
    nextButtonLabel: 'Next',
    firstButtonLabel: 'First',
    lastButtonLabel: 'Last',
    pageLinks: '.page-link',
    activePage: '.page-item.active .page-link'
  };

  override getComponentSelector(): string {
    return 'ngb-pagination';
  }

  override pageLink(page: string): Locator {
    return this.locatorRoot.getByRole('link', { name: page, exact: true });
  }
}

/**
 * Page object for all four DF pagination variants: numbered or input-based, parent-controlled or routed.
 * Navigation controls assume the default English accessible labels.
 * Numbered-page locators do not match the page-entry field of input variants.
 * @see https://design-factory.amadeus.net/components/pagination
 */
export class DfPaginationPO extends PaginationPO {
  protected readonly selectors = {
    previousButtonLabel: 'Go to previous page',
    nextButtonLabel: 'Go to next page',
    firstButtonLabel: 'Go to first page',
    lastButtonLabel: 'Go to last page',
    pageLinks: '.df-pagination-link',
    activePage: '.df-pagination-link.df-active'
  };

  /** @inheritDoc */
  override getComponentSelector(): string {
    return 'df-pagination, df-pagination-input, df-pagination-routed, df-pagination-routed-input';
  }

  /**
   * Locates a numbered control by its text, allowing surrounding whitespace.
   * @param page - Displayed page number; interpreted as a regular-expression fragment.
   */
  override pageLink(page: string): Locator {
    return this.pageLinks.filter({ hasText: new RegExp(`^\\s*${page}\\s*$`) });
  }
}
