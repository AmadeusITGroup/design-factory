import { expect, Locator, Page } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared dropdown trigger, menu and user-interaction behavior. */
export abstract class DropdownPO extends BasePO {
  protected abstract readonly selectors: {
    button: string;
    host: string;
    menu: string;
    item: string;
  };

  /** Creates a dropdown page object with a zero-based component index, defaulting to the first dropdown. */
  constructor(container: Page | Locator, index = 0) {
    super(container, index);
  }

  /** Returns the dropdown root selector, or an empty string to use the supplied container. */
  abstract override getComponentSelector(): string;

  /** Dropdown toggle button. */
  get button(): Locator {
    return this.locatorRoot.locator(this.selectors.button);
  }

  /** Declaring dropdown host, which may differ from the rendered menu. */
  get host(): Locator {
    return this.locatorRoot.locator(this.selectors.host);
  }

  /** Rendered menu within the root; the legacy implementation also resolves body-portaled menus. */
  get menu(): Locator {
    return this.locatorRoot.locator(this.selectors.menu);
  }

  /** Menu commands and navigation items. */
  get items(): Locator {
    return this.menu.locator(this.selectors.item);
  }

  /** Locates a menu item by zero-based index; defaults to the first item. */
  item(nth = 0): Locator {
    return this.items.nth(nth);
  }

  /** Clicks the toggle and waits for a visible menu; assumes the dropdown is initially closed. */
  async open(): Promise<void> {
    await this.button.click();
    await expect(this.menu).toBeVisible();
  }

  /** Focuses the toggle, presses Enter and waits for a visible menu; assumes it is initially closed. */
  async openWithKeyboard(): Promise<void> {
    await this.button.focus();
    await this._page.keyboard.press('Enter');
    await expect(this.menu).toBeVisible();
  }

  /** Currently focused element within the menu. */
  get focusedItem(): Locator {
    return this.menu.locator(':focus');
  }
}

export class DfDropdownLegacyPO extends DropdownPO {
  readonly #index: number;

  constructor(container: Page | Locator, index = 0) {
    super(container, index);
    this.#index = index;
  }

  override getComponentSelector(): string {
    return 'div[ngbdropdown]';
  }

  protected readonly selectors = {
    button: 'button[ngbdropdowntoggle]',
    host: 'div[ngbdropdown]',
    menu: '.dropdown-menu',
    item: '[ngbdropdownitem]'
  };

  override get menu(): Locator {
    const inlineMenu = this.locatorRoot.locator(this.selectors.menu);
    const portaledMenu = this._page.locator(`body > div > ${this.selectors.menu}`).nth(this.#index);
    return inlineMenu.or(portaledMenu);
  }
}

/**
 * Page object for a DF dropdown toggle and its rendered menu.
 * Pass a container enclosing both the toggle and menu; the empty root selector uses that container unchanged.
 * The inherited constructor's index does not narrow this container.
 * @see https://design-factory.amadeus.net/components/dropdown
 */
export class DfDropdownPO extends DropdownPO {
  /** @inheritDoc */
  override getComponentSelector(): string {
    return '';
  }

  protected override selectors = {
    button: '.df-dropdown-toggle',
    host: '.df-dropdown-host',
    menu: '.df-dropdown',
    item: '.df-dropdown-item'
  };

  /** @inheritDoc Waits for focus to move into the menu before continuing. */
  override async openWithKeyboard(): Promise<void> {
    await super.openWithKeyboard();
    await expect(this.focusedItem).toBeFocused();
  }
}
