import { Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared branding and navigation locators for topnav page objects. */
export abstract class TopnavPO extends BasePO {
  protected abstract readonly selectors: {
    product: string;
    toggle: string;
    search: string;
    navLinks: string;
    dropdowns: string;
  };

  /** Returns the CSS selector for the topnav root. */
  abstract override getComponentSelector(): string;

  /** Brand or product link leading to the application's home page. */
  get product(): Locator {
    return this.locatorRoot.locator(this.selectors.product);
  }

  /** Responsive navigation toggle. */
  get toggle(): Locator {
    return this.locatorRoot.locator(this.selectors.toggle);
  }

  /** Search inputs provided by the application. */
  get search(): Locator {
    return this.locatorRoot.locator(this.selectors.search);
  }

  /** Navigation anchors within the topnav. */
  get navLinks(): Locator {
    return this.locatorRoot.locator(this.selectors.navLinks);
  }

  /** Navigation buttons that open subnavigation dropdowns. */
  get dropdowns(): Locator {
    return this.locatorRoot.locator(this.selectors.dropdowns);
  }

  /** Quick-action buttons; unsupported by the legacy implementation. */
  abstract get quickActionButton(): Locator;

  /** Quick-actions region; unsupported by the legacy implementation. */
  abstract get quickActionsContainer(): Locator;

  /** Responsive quick-actions toggle; unsupported by the legacy implementation. */
  abstract get quickActionsToggle(): Locator;

  /** Theme picker toggle in the desktop topnav or open drawer. */
  abstract get themePickerToggle(): Locator;

  /** Options in the active theme picker menu. */
  abstract get themePickerOptions(): Locator;
}

export class DfTopnavLegacyPO extends TopnavPO {
  override getComponentSelector(): string {
    return 'header';
  }

  protected readonly selectors = {
    product: '.navbar-brand',
    toggle: '.navbar-toggler',
    search: 'input[type="search"]',
    navLinks: 'a.nav-link',
    dropdowns: 'button.dropdown-toggle.nav-link'
  };

  override get quickActionButton(): Locator {
    throw new Error('Quick action button is not present in the legacy topnav');
  }

  override get quickActionsContainer(): Locator {
    throw new Error('Quick actions container is not present in the legacy topnav');
  }

  override get quickActionsToggle(): Locator {
    throw new Error('Quick actions toggle is not present in the legacy topnav');
  }

  override get themePickerToggle(): Locator {
    throw new Error('Theme picker is not present in the legacy topnav');
  }

  override get themePickerOptions(): Locator {
    throw new Error('Theme picker is not present in the legacy topnav');
  }
}

/**
 * Page object for DF top navigation, including responsive navigation and quick actions.
 * Optional controls and their visibility depend on the layout and projected application content.
 * @see https://design-factory.amadeus.net/components/topnav
 */
export class DfTopnavPO extends TopnavPO {
  /** @inheritDoc */
  override getComponentSelector(): string {
    return '.df-topnav';
  }

  protected override readonly selectors = {
    product: '.df-topnav-brand-link',
    toggle: '.df-topnav-toggle-button',
    search: 'input[type="search"]',
    navLinks: 'a.df-topnav-navigation-link',
    dropdowns: 'button.df-topnav-navigation-link[aria-expanded]',
    quickActionButton: 'button.df-topnav-quick-action-btn,button.df-topnav-drawer-button',
    quickActionsContainer:
      'html:not(:has(.df-topnav-quick-actions-drawer)) .df-topnav-quick-actions, .df-topnav-drawer-buttons-container',
    quickActionsToggle: 'button[aria-label="Toggle quick actions menu"]',
    themePickerToggle: '.df-topnav-quick-action-theme-picker-toggle',
    themePickerDropdown: '.df-topnav-quick-action-theme-picker-dropdown'
  };

  /** All configured quick-action buttons, such as settings or notifications. */
  override get quickActionButton(): Locator {
    return this.quickActionsContainer.locator(this.selectors.quickActionButton);
  }

  /** Quick-actions region in the topnav when closed, or in the drawer when open. */
  override get quickActionsContainer(): Locator {
    return this._page.locator(this.selectors.quickActionsContainer);
  }

  /** Responsive quick-actions menu toggle, located by its default English accessible label. */
  override get quickActionsToggle(): Locator {
    return this.locatorRoot.locator(this.selectors.quickActionsToggle);
  }

  /** @inheritDoc */
  override get themePickerToggle(): Locator {
    return this.quickActionsContainer.locator(this.selectors.themePickerToggle);
  }

  /** @inheritDoc */
  override get themePickerOptions(): Locator {
    return this.quickActionsContainer.locator(this.selectors.themePickerDropdown).getByRole('option');
  }

  override get search(): Locator {
    return this.quickActionsContainer.locator(this.selectors.search);
  }
}
