import { Component, signal } from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-checkbox-deprecated-validation',
  templateUrl: './checkbox-validation.html',
  imports: [FormField]
})
export class NgbdCheckboxValidation {
  private readonly model = signal(false);
  readonly form = form(this.model, (schemaPath) => {
    required(schemaPath);
  });

  constructor() {
    this.form().markAsTouched();
  }
}
