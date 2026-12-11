import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { form, FormField, required } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-radio-deprecated-mandatory',
  templateUrl: './radio-mandatory.html',
  imports: [FormField, DfButton]
})
export class NgbdRadioMandatory {
  private readonly model = signal('');
  readonly form = form(this.model, (schemaPath) => {
    required(schemaPath);
  });

  constructor() {
    this.form().markAsTouched();
  }

  reset() {
    this.model.set('');
  }
}
