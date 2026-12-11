import { booleanAttribute, Component, inject, input, ViewEncapsulation } from '@angular/core';
import { ɵDfButtonGroupInjectionToken, ɵDfButtonVisual, ɵuseDfButtonStyles } from '@design-factory/angular/button';
import { DfButtonGroup } from '@design-factory/angular/buttongroup';
import { DfFormFieldControl, DfFormFieldControlReference } from '@design-factory/angular/form-field';
import { ɵDfRadioGroupHost, ɵDfRadioHost, ɵDfRadioHostInput } from '@design-factory/angular/radio';

/**
 * Groups radio options and renders them as a single visually joined control.
 *
 * The group owns selection state and form integration. Its `size`, `appearance`, `mirror`, and
 * `orientation` inputs control the joined button appearance. Use `disabled` on an individual
 * `df-radio-button` to disable only that option.
 *
 * ```html
 * <df-radio-button-group [formField]="form.paymentMethod" aria-label="Payment method">
 *   <df-radio-button value="card">Credit card</df-radio-button>
 *   <df-radio-button value="paypal">PayPal</df-radio-button>
 * </df-radio-button-group>
 * ```
 *
 * Note that this component is in the `@design-factory/angular/buttongroup/radiobutton` entry point.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-radio-button-group',
  hostDirectives: [
    {
      directive: ɵDfRadioGroupHost,
      inputs: ['value', 'name', 'disabled', 'id', 'required', 'alwaysShowInvalid', 'size', 'aria-describedby'],
      outputs: ['valueChange', 'touch']
    }
  ],
  providers: [
    {
      provide: ɵDfButtonGroupInjectionToken,
      useExisting: DfRadioButtonGroup
    }
  ],
  host: {
    role: 'radiogroup',
    '[class.df-btn-group]': '!spaced()',
    '[class.df-btn-group-detached]': 'spaced()'
  },
  template: `<ng-content />`
})
export class DfRadioButtonGroup<TValue = unknown> extends DfButtonGroup implements DfFormFieldControlReference {
  private readonly radioGroupHost = inject(ɵDfRadioGroupHost<TValue>, { self: true });
  /** @internal */
  readonly formFieldControl: DfFormFieldControl = this.radioGroupHost;

  /**
   * The appearance of the buttons in the group.
   * @defaultValue `'solid'`
   */
  override readonly appearance = input<'solid' | 'outline'>('solid');

  /**
   * Adds spacing between buttons in the group.
   * @defaultValue `false`
   */
  readonly spaced = input(false, { transform: booleanAttribute });

  /**
   * The effective size of the buttons in the group. Resolves to the `size` input.
   * @internal
   */
  override readonly effectiveSize = this.radioGroupHost.effectiveSize;

  /**
   * Moves focus to the selected item, or to the first enabled item when none is selected. Does
   * nothing when the group is disabled.
   */
  focus(options?: FocusOptions): void {
    this.radioGroupHost.focus(options);
  }
}

/**
 * A radio option with the visual appearance of a `dfButton` in a `df-radio-button-group`.
 *
 * The `value` input is required and becomes the group's selected value when this option is
 * selected. Project the option's label or other descriptive content as children. This component
 * must be used inside a `df-radio-button-group`.
 *
 * Note that this component is in the `@design-factory/angular/buttongroup/radiobutton` entry point.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-radio-button',
  encapsulation: ViewEncapsulation.None,
  hostDirectives: [
    {
      directive: ɵDfRadioHost,
      inputs: ['id', 'aria-label', 'aria-labelledby', 'value', 'disabled']
    },
    {
      directive: ɵDfButtonVisual
    }
  ],
  host: {
    class: 'df-radio-btn'
  },
  imports: [ɵDfRadioHostInput],
  styles: "@use '@design-factory/components-styles/buttongroup/radiobutton';",
  template: `
    <input type="radio" dfRadioInput />
    <label [for]="radioHost.id()" (mousedown)="$event.preventDefault()"><ng-content /></label>
  `
  // preventDefault() on mousedown avoids losing focus when clicking the label while the input is already focused
})
export class DfRadioButton<TValue = unknown> {
  private readonly radioHost = inject(ɵDfRadioHost<TValue>, { self: true });

  /**
   * Moves focus to the internal radio input.
   */
  focus(options?: FocusOptions): void {
    this.radioHost.focus(options);
  }

  constructor() {
    ɵuseDfButtonStyles();
  }
}
