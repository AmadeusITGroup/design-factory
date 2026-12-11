import { Directive } from '@angular/core';
import type { DfSelectTemplateContext, DfSelectValue } from './select.types';

/**
 * Popup header content declared with `ng-template[dfSelectHeader]` inside either select.
 * Rendered before and outside the scrolling listbox, without participating in option navigation.
 *
 * @since 23.0
 */
@Directive({ selector: 'ng-template[dfSelectHeader]' })
export class DfSelectHeaderTemplate {}

/**
 * Popup footer content declared with `ng-template[dfSelectFooter]` inside either select.
 * Rendered after and outside the scrolling listbox, without participating in option navigation.
 *
 * @since 23.0
 */
@Directive({ selector: 'ng-template[dfSelectFooter]' })
export class DfSelectFooterTemplate {}

/**
 * Custom non-interactive option display declared with `ng-template[dfSelectOption]` inside either select.
 * Receives {@link DfSelectTemplateContext}; inline `df-option` content takes precedence.
 *
 * @since 23.0
 */
@Directive({ selector: 'ng-template[dfSelectOption]' })
export class DfSelectOptionTemplate<_TValue extends DfSelectValue> {
  /** @internal Narrows the template context for Angular's template type checker. */
  static ngTemplateContextGuard<TValue extends DfSelectValue>(
    _directive: DfSelectOptionTemplate<TValue>,
    _context: unknown
  ): _context is DfSelectTemplateContext<TValue> {
    return true;
  }
}

/**
 * Custom non-interactive selection display declared with `ng-template[dfSelectValue]` inside either select.
 * Receives {@link DfSelectTemplateContext} for the single selected value or each multiple-select tag.
 *
 * @since 23.0
 */
@Directive({ selector: 'ng-template[dfSelectValue]' })
export class DfSelectValueTemplate<_TValue extends DfSelectValue> {
  /** @internal Narrows the template context for Angular's template type checker. */
  static ngTemplateContextGuard<TValue extends DfSelectValue>(
    _directive: DfSelectValueTemplate<TValue>,
    _context: unknown
  ): _context is DfSelectTemplateContext<TValue> {
    return true;
  }
}
