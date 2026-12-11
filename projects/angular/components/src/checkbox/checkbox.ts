import { useComponentStyles } from '@design-factory/angular/internals';
import { Component, inject, ViewEncapsulation } from '@angular/core';
import { DfFormFieldControl, DfFormFieldControlReference } from '@design-factory/angular/form-field';
import { ɵDfCheckboxHost, ɵDfCheckboxHostInput } from './checkbox-host';

/**
 * Shared styles for the checkbox component.
 *
 * @internal
 */
@Component({
  selector: 'df-checkbox-styles',
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/checkbox';",
  template: ''
})
class DfCheckboxStyles {}

/**
 * Hook to apply the shared checkbox styles to a component.
 *
 * @internal
 */
export function ɵuseDfCheckboxStyles(): void {
  useComponentStyles(DfCheckboxStyles);
}

/**
 * @import { DfFormField } from '@design-factory/angular/form-field';
 * @import { DfCheckboxGroup } from '@design-factory/angular/checkbox';
 */

/**
 * Test Checkbox component that can be used as a standalone control or as a form field control within a {@link DfFormField} component.
 * For the grouping of checkboxes, use the {@link DfCheckboxGroup} component.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-checkbox',
  hostDirectives: [
    {
      directive: ɵDfCheckboxHost,
      inputs: [
        'id',
        'checked',
        'indeterminate',
        'disabled',
        'required',
        'size',
        'alwaysShowInvalid',
        'aria-label',
        'aria-labelledby',
        'aria-describedby'
      ],
      outputs: ['checkedChange', 'touch']
    }
  ],
  imports: [ɵDfCheckboxHostInput],
  host: {
    class: 'df-checkbox',
    '[class.df-checkbox-sm]': `checkboxHost.effectiveSize() === 'sm'`,
    '[class.df-checkbox-lg]': `checkboxHost.effectiveSize() === 'lg'`,
    '[class.df-checkbox-invalid]': 'checkboxHost.effectiveTouchedInvalid()',
    '[class.df-checkbox-disabled]': 'checkboxHost.effectiveDisabled()',
    '[class.df-checkbox-indeterminate]': 'checkboxHost.indeterminateApplied()'
  },
  template: `
    <input type="checkbox" class="df-checkbox-input" dfCheckboxHostInput />
    <label
      class="df-checkbox-content"
      [for]="checkboxHost.id()"
      [id]="checkboxHost.contentId()"
      (mousedown)="$event.preventDefault()"
    >
      <ng-content />
      @if (checkboxHost.showMandatoryIndicator()) {
        <span class="df-checkbox-mandatory-indicator" aria-hidden="true">*</span>
      }
    </label>
  `
})
export class DfCheckbox implements DfFormFieldControlReference {
  constructor() {
    ɵuseDfCheckboxStyles();
  }

  private readonly checkboxHost = inject(ɵDfCheckboxHost, { self: true });
  /** @internal */
  readonly formFieldControl: DfFormFieldControl = this.checkboxHost;

  /** Moves focus to the internal native checkbox input. */
  focus(options?: FocusOptions): void {
    this.checkboxHost.focus(options);
  }
}
