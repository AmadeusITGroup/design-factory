import { BasePO } from './base.po';
import { expect, type Locator } from '@playwright/test';

/** Shared locators and behavior for Scrollspy page objects. */
export abstract class ScrollspyPO extends BasePO {
  protected abstract readonly selectors: {
    navLinks: string;
    activeNavLinks: string;
    scrollContainer: string;
  };

  /** Returns the component CSS selector. */
  override getComponentSelector(): string {
    return '.scrollspy-demo';
  }

  /** All menu entries, including nested fragment entries. */
  get navLinks(): Locator {
    return this.locatorRoot.locator(this.selectors.navLinks);
  }

  /** Menu entries currently marked active by scroll tracking. */
  get activeNavLinks(): Locator {
    return this.locatorRoot.locator(this.selectors.activeNavLinks);
  }

  /** Scrollable fragment container within the root. */
  get scrollContainer(): Locator {
    return this.locatorRoot.locator(this.selectors.scrollContainer);
  }

  /** Waits for an existing fragment ID (without a leading `#`) to reach its reachable scroll position, allowing one CSS pixel of rounding. */
  async expectScrolledTo(fragmentId: string): Promise<void> {
    await expect
      .poll(
        () =>
          this.scrollContainer.evaluate((el, id) => {
            const fragment = el.querySelector(`#${CSS.escape(id)}`)!;
            const requestedTop = el.scrollTop + fragment.getBoundingClientRect().top - el.getBoundingClientRect().top;
            // Final fragments may not have enough content after them to reach the container top.
            const destination = Math.max(0, Math.min(requestedTop, el.scrollHeight - el.clientHeight));
            return Math.abs(el.scrollTop - destination);
          }, fragmentId),
        { message: `Scrollspy should scroll to "${fragmentId}"` }
      )
      // Allow one CSS pixel for rounding between fractional layout and the scroll offset.
      .toBeLessThanOrEqual(1);
  }
}

export class DfScrollspyLegacyPO extends ScrollspyPO {
  protected readonly selectors = {
    navLinks: '.nav-link',
    activeNavLinks: '.nav-link.active',
    scrollContainer: '[ngbScrollSpy]'
  };
}

/**
 * Page object for a DF scrollspy menu and its associated scroll container.
 * The supplied container must contain the `.scrollspy-demo` wrapper used as the root, enclosing both menu and content.
 * @see https://design-factory.amadeus.net/components/scrollspy
 */
export class DfScrollspyPO extends ScrollspyPO {
  protected override selectors = {
    navLinks: '.df-scrollspy-item',
    activeNavLinks: '.df-scrollspy-item.df-active',
    scrollContainer: '[dfScrollSpy]'
  };
}
