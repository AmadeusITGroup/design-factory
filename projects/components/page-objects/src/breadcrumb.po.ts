import { BasePO } from './base.po';

/** Shared root contract for breadcrumb navigation containers. */
export abstract class BreadcrumbPO extends BasePO {
  /** Returns the CSS selector for the breadcrumb navigation container. */
  abstract override getComponentSelector(): string;
}

export class DfBreadcrumbLegacyPO extends BreadcrumbPO {
  override getComponentSelector(): string {
    return 'nav';
  }
}

/**
 * Page object for the DF breadcrumb navigation container.
 * @see https://design-factory.amadeus.net/components/breadcrumb
 */
export class DfBreadcrumbPO extends BreadcrumbPO {
  /** @inheritDoc */
  override getComponentSelector(): string {
    return '.df-breadcrumb';
  }
}
