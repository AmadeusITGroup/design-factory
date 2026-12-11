import { Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared locators and behavior for Sidenav page objects. */
export abstract class SidenavPO extends BasePO {
  protected abstract readonly selectors: {
    search: string;
    resizeButton: string;
    collapseButton: string;
    sidenavButton: string;
    sidenavLink: string;
    itemCollapseElement: string;
    mobileHeaderBackButton: string;
    drawerContent: string;
    activeLink: string;
    sidenavLabel: string;
  };

  /** @inheritDoc */
  override getComponentSelector(): string {
    return '.df-sidenav';
  }

  /** Search input, when provided by the application. */
  get search(): Locator {
    return this.locatorRoot.locator(this.selectors.search);
  }

  /** Drawer resize handle, when resizing is enabled. */
  get resizeButton(): Locator {
    return this.locatorRoot.locator(this.selectors.resizeButton);
  }

  /** Control that toggles the minimized sidenav layout. */
  get collapseButton(): Locator {
    return this.locatorRoot.locator(this.selectors.collapseButton);
  }

  /** Section buttons, including controls that expand nested navigation. */
  get sidenavButton(): Locator {
    return this.locatorRoot.locator(this.selectors.sidenavButton);
  }

  /** Leaf navigation anchors, including routed and native links. */
  get sidenavLink(): Locator {
    return this.locatorRoot.locator(this.selectors.sidenavLink);
  }

  /** Nested list regions within the sidenav body. */
  get itemCollapseElement(): Locator {
    return this.locatorRoot.locator(this.selectors.itemCollapseElement);
  }

  /** Mobile header back control. */
  get mobileHeaderBackButton(): Locator {
    return this.locatorRoot.locator(this.selectors.mobileHeaderBackButton);
  }

  /** Rendered drawer surface within the sidenav. */
  get drawerContent(): Locator {
    return this.locatorRoot.locator(this.selectors.drawerContent);
  }

  /** Navigation elements marked as the current page. */
  get activeLink(): Locator {
    return this.locatorRoot.locator(this.selectors.activeLink);
  }

  /** Text label elements for navigation entries. */
  get sidenavLabel(): Locator {
    return this.locatorRoot.locator(this.selectors.sidenavLabel);
  }
}

/**
 * Page object for the DF sidenav, including its minimized and mobile layouts.
 * Optional controls and their visibility depend on the current responsive layout and configuration.
 * @see https://design-factory.amadeus.net/components/sidenav
 */
export class DfSidenavPO extends SidenavPO {
  protected readonly selectors = {
    search: 'input[type="search"]',
    resizeButton: 'button.df-drawer-splitter-handle',
    collapseButton: 'button.df-sidenav-toggle-minimized',
    sidenavButton: 'button.df-sidenav-button',
    sidenavLink: 'a.df-sidenav-button',
    itemCollapseElement: '.df-sidenav-body [role="list"]',
    mobileHeaderBackButton: '.df-sidenav-mobile-header .df-sidenav-button',
    drawerContent: '.df-drawer',
    activeLink: '[aria-current="page"]',
    sidenavLabel: '.df-sidenav-label'
  };
}
