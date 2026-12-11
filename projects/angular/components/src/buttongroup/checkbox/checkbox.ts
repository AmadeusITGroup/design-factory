import { Component, inject, ViewEncapsulation } from '@angular/core';
import { ɵDfButtonVisual, ɵuseDfButtonStyles } from '@design-factory/angular/button';
import { ɵDfCheckboxHost, ɵDfCheckboxHostInput } from '@design-factory/angular/checkbox';
import { DfFormFieldControl, DfFormFieldControlReference } from '@design-factory/angular/form-field';

/**
 * A button-style checkbox for use within a {@link DfCheckboxButtonGroup}.
 *
 * It preserves native checkbox semantics while rendering its associated label as a Design Factory button.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-checkbox-button',
  encapsulation: ViewEncapsulation.None,
  hostDirectives: [
    {
      directive: ɵDfCheckboxHost,
      inputs: ['id', 'checked', 'disabled', 'aria-label', 'aria-labelledby', 'aria-describedby'],
      outputs: ['checkedChange', 'touch']
    },
    {
      directive: ɵDfButtonVisual
    }
  ],
  imports: [ɵDfCheckboxHostInput],
  styles: "@use '@design-factory/components-styles/buttongroup/checkbox-button';",
  host: {
    class: 'df-checkbox df-checkbox-button',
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
    </label>
  `
  // preventDefault() on mousedown avoids losing focus when clicking the label while the input is already focused
})
export class DfCheckboxButton implements DfFormFieldControlReference {
  private readonly checkboxHost = inject(ɵDfCheckboxHost, { self: true });
  /** @internal */
  readonly formFieldControl: DfFormFieldControl = this.checkboxHost;

  /** Moves focus to the internal native checkbox input. */
  focus(options?: FocusOptions): void {
    this.checkboxHost.focus(options);
  }

  constructor() {
    ɵuseDfButtonStyles();
  }
}
