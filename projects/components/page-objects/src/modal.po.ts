import { expect, Locator } from '@playwright/test';
import { BasePO } from './base.po';

/** Shared modal surfaces, header controls and opening assertions. */
export abstract class ModalPO extends BasePO {
  protected abstract readonly selectors: {
    visualRoot: string;
    header: string;
  };

  protected abstract readonly openClass: RegExp;

  /** Returns the CSS selector for the modal root. */
  abstract override getComponentSelector(): string;

  /** Visible content surface, suitable for cropped screenshots. */
  get visualRoot(): Locator {
    return this.locatorRoot.locator(this.selectors.visualRoot);
  }

  /** Header dismiss control, when enabled by the modal's dismissal policy. */
  abstract get closeButton(): Locator;

  /** Heading row containing the title and optional dismiss control. */
  get header(): Locator {
    return this.visualRoot.locator(this.selectors.header);
  }

  /** Waits for the modal's open class and visible surface; does not assert initial focus. */
  async waitUntilOpen(): Promise<void> {
    await expect(this.locatorRoot).toHaveClass(this.openClass);
    await expect(this.visualRoot).toBeVisible();
  }
}

export class DfModalLegacyPO extends ModalPO {
  protected readonly selectors = {
    visualRoot: '.modal-content',
    header: '.modal-header'
  };

  protected readonly openClass = /\bshow\b/;

  override getComponentSelector(): string {
    return 'ngb-modal-window';
  }

  override get closeButton(): Locator {
    return this.header.getByRole('button');
  }
}

/**
 * Page object for an open DF native-dialog modal.
 * Closed dialogs are excluded from the root locator, including declarative dialogs retained in the DOM.
 * @see https://design-factory.amadeus.net/components/modal
 */
export class DfModalPO extends ModalPO {
  protected readonly selectors = {
    visualRoot: '.df-modal-surface',
    header: '.df-modal-header'
  };

  protected readonly openClass = /df-modal-show/;

  /** @inheritDoc */
  override getComponentSelector(): string {
    return 'dialog.df-modal[open]';
  }

  /** Standard header dismiss control; absent when close-button dismissal is disabled or hidden. */
  override get closeButton(): Locator {
    return this.header.locator('.df-modal-close');
  }
}
