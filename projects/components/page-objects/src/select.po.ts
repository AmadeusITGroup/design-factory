import { expect, type Locator, type Page } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared trigger, popup and option behavior for standard DF selects. */
export abstract class SelectPO extends BasePO {
  /** Creates a select page object, scoped to the first matching control unless an index is supplied. */
  constructor(container: Page | Locator, index = 0) {
    super(container, index);
  }

  /** Returns the selector for the single- or multiple-select host. */
  abstract override getComponentSelector(): string;

  /** Focusable combobox trigger. */
  get trigger(): Locator {
    return this.locatorRoot.getByRole('combobox');
  }

  /** Pointer toggle that remains unobstructed when selected tags cover the trigger. */
  get toggle(): Locator {
    return this.trigger.locator('.df-select-chevron');
  }

  /** Clear-selection button, present only when clearing is available. */
  get clearButton(): Locator {
    return this.locatorRoot.locator('.df-select-clear');
  }

  /**
   * Resolves this control's open listbox through aria-controls, including body- and dialog-portaled popups.
   * Waits for the popup to open; the returned locator can also be used after it closes.
   */
  async getListbox(): Promise<Locator> {
    await expect(this.trigger).toHaveAttribute('aria-controls', /.+/);
    const id = await this.trigger.getAttribute('aria-controls');
    return this._page.locator(`[id=${JSON.stringify(id)}]`);
  }

  /** Resolves this control's open floating window, including any header and footer. */
  async getPopup(): Promise<Locator> {
    return (await this.getListbox()).locator('xpath=ancestor::df-select-window');
  }

  /** Resolves an option by its exact accessible name, or by a regular expression, in this control's open popup. */
  async getOption(name: string | RegExp): Promise<Locator> {
    return (await this.getListbox()).getByRole('option', { name, exact: true });
  }

  /** Opens a closed popup with the pointer and waits for its listbox. */
  async open(): Promise<void> {
    await this.toggle.click();
    await expect(await this.getListbox()).toBeVisible();
  }

  /** Dismisses the popup with Escape without committing a highlighted candidate. */
  async close(): Promise<void> {
    await this.trigger.press('Escape');
    await expect(this.trigger).toHaveAttribute('aria-expanded', 'false');
  }
}

/** Page object for the standard single-value `df-select`, not legacy ng-select. */
export class DfSelectPO extends SelectPO {
  /** @inheritDoc */
  override getComponentSelector(): string {
    return 'df-select';
  }
}
