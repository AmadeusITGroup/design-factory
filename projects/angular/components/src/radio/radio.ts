import { Component, inject, ViewEncapsulation } from '@angular/core';
import { DfFormFieldControl, DfFormFieldControlReference } from '@design-factory/angular/form-field';
import { suppressInitialTransition, useComponentStyles } from '@design-factory/angular/internals';
import { ɵDfRadioGroupHost, ɵDfRadioHost, ɵDfRadioHostInput } from './radio-host';

/**
 * Hook to apply the shared radio styles to a component.
 *
 * @internal
 */
@Component({
  selector: 'df-radio-styles',
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/radio';",
  template: ''
})
class DfRadioStyles {}

/**
 * Hook to apply the shared radio styles to a component.
 *
 * @internal
 */
export function ɵuseDfRadioStyles(): void {
  useComponentStyles(DfRadioStyles);
}

/**
 * Groups a set of mutually exclusive `df-radio` options.
 *
 * Renders a native `role="radiogroup"` container. Project `df-radio` elements as content; only one
 * can be selected at a time.
 *
 * Form integration is handled at the group level. Individual `df-radio` items have no form wiring of their own.
 *
 * ```html
 * <df-radio-group [formField]="form.paymentMethod">
 *   <df-radio value="card">Credit card</df-radio>
 *   <df-radio value="paypal">PayPal</df-radio>
 * </df-radio-group>
 * ```
 *
 * @since 22.1
 */
@Component({
  selector: 'df-radio-group',
  hostDirectives: [
    {
      directive: ɵDfRadioGroupHost,
      inputs: ['value', 'name', 'disabled', 'id', 'required', 'alwaysShowInvalid', 'size', 'aria-describedby'],
      outputs: ['valueChange', 'touch']
    }
  ],
  host: {
    class: 'df-radio-group',
    '[class.df-radio-group-sm]': `radioGroupHost.effectiveSize() === 'sm'`,
    '[class.df-radio-group-lg]': `radioGroupHost.effectiveSize() === 'lg'`,
    '[class.df-radio-group-invalid]': 'radioGroupHost.touchedInvalid()'
  },
  template: `<ng-content />`
})
export class DfRadioGroup<TValue = unknown> implements DfFormFieldControlReference {
  private readonly radioGroupHost = inject(ɵDfRadioGroupHost<TValue>, { self: true });
  /** @internal */
  readonly formFieldControl: DfFormFieldControl = this.radioGroupHost;

  /**
   * Moves focus to the selected item, or to the first enabled item if none is selected. Does
   * nothing if the group is disabled.
   */
  focus(options?: FocusOptions): void {
    this.radioGroupHost.focus(options);
  }
}

/**
 * Design Factory radio button.
 *
 * Renders a native `<input type="radio">` underneath with a custom visual. Any projected content
 * is rendered inline-end of the radio button (typically a label or description).
 *
 * Must be used inside a `df-radio-group`, which owns the group's selection state and form
 * integration. Size and disabled state cascade from the parent group; set `disabled` on this
 * item to disable only this option.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-radio',
  hostDirectives: [
    {
      directive: ɵDfRadioHost,
      inputs: ['id', 'aria-label', 'aria-labelledby', 'value', 'disabled']
    }
  ],
  imports: [ɵDfRadioHostInput],
  host: {
    class: 'df-radio'
  },
  template: `
    <input type="radio" class="df-radio-input" dfRadioInput />
    <label class="df-radio-content" [for]="radioHost.id()" (mousedown)="$event.preventDefault()"><ng-content /></label>
  `
  // preventDefault() on mousedown avoids losing focus when clicking the label while the input is already focused
})
export class DfRadio<TValue = unknown> {
  private readonly radioHost = inject(ɵDfRadioHost<TValue>, { self: true });
  constructor() {
    suppressInitialTransition();
    ɵuseDfRadioStyles();
  }

  /**
   * Moves focus to the internal `<input>` element.
   */
  focus(options?: FocusOptions): void {
    this.radioHost.focus(options);
  }
}
