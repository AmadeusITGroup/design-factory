import { Component, signal } from '@angular/core';
import { disabled, form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-radio-deprecated-disabled',
  templateUrl: './radio-disabled.html',
  imports: [FormField]
})
export class NgbdRadioDisabled {
  private readonly model = signal('option2');
  readonly form = form(this.model, (schemaPath) => {
    disabled(schemaPath);
  });
}
