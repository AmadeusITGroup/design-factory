import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-radio-deprecated-basic',
  templateUrl: './radio-basic.html',
  imports: [FormField, DfButton]
})
export class NgbdRadioBasic {
  private readonly model = signal('');
  readonly form = form(this.model);
}
