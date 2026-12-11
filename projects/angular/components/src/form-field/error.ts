import { Component, computed, inject, input } from '@angular/core';
import { DfIcon, ɵcircleMinus } from '@design-factory/angular/icon';
import { generateId } from '@design-factory/core/utils/id';
import { DfFormField } from './form-field';

/**
 * Displays a validation error for a control inside a {@link DfFormField}.
 *
 * Set {@link DfError.on | on} to show the message only when the control is touched, invalid,
 * and contains one of the specified validation errors. Without `on`, the message is always visible.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-error',
  host: {
    '[attr.id]': 'null'
  },
  imports: [DfIcon],
  template: `
    @if (showError()) {
      <div class="df-error" [attr.id]="id()">
        <df-icon class="df-error-icon" [icon]="circleMinusIcon" /><ng-content />
      </div>
    }
  `,
  styles: `
    :host {
      display: contents;
    }
  `
})
export class DfError {
  private readonly circleMinusIcon = ɵcircleMinus;

  /**
   * The unique ID applied to the error message element.
   *
   * The parent form field includes this ID in the control's `aria-describedby` attribute while
   * the error is visible.
   *
   * @defaultValue `'dfId-[number]'`
   */
  readonly id = input(generateId());

  /**
   * Validation error codes that activate this message.
   *
   * Accepts an array or a space-separated string. When empty, the message is always visible.
   *
   * @defaultValue `[]`
   */
  readonly on = input([], {
    transform: (value: unknown) => (Array.isArray(value) ? (value as string[]) : String(value).split(' '))
  });

  private readonly formField = inject(DfFormField);

  /**
   * Whether the error message is currently visible.
   *
   * A message without error codes is always visible. A conditional message is visible when
   * its control is touched and invalid and has at least one matching validation error.
   */
  private readonly showError = computed(() => {
    const errorCodes = this.on();
    if (!errorCodes.length) {
      return true;
    }
    const fieldControl = this.formField['fieldControl']();
    if (!fieldControl['touchedInvalid']()) {
      return false;
    }
    return errorCodes.some((code) => !!fieldControl['validationErrorCodes']()[code]);
  });
}
