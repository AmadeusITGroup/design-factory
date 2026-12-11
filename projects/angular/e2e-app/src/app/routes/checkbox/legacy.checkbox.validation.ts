import { Component, signal } from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';

@Component({
  imports: [FormField],
  template: `
    <form id="validation" novalidate style="width: fit-content; padding: 5px">
      <div class="form-check">
        <input
          class="form-check-input"
          type="checkbox"
          id="checkbox-validation"
          [formField]="form"
          [class.is-invalid]="form().invalid()"
          [attr.aria-invalid]="form().invalid() ? 'true' : undefined"
          [attr.aria-describedby]="form().invalid() ? 'error-checkbox-validation' : undefined"
        />
        <label class="form-check-label" for="checkbox-validation">
          Checkbox with error helptext
          <span class="mandatory-indicator" aria-hidden="true">*</span>
        </label>
        <div class="invalid-feedback small" id="error-checkbox-validation">Error message goes here</div>
      </div>
    </form>
  `
})
export class LegacyCheckboxValidation {
  private readonly model = signal(false);

  readonly form = form(this.model, (schemaPath) => {
    required(schemaPath);
  });

  constructor() {
    this.form().markAsTouched();
  }
}
