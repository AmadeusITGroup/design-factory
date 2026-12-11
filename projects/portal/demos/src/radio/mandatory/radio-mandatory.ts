import { Component, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { DfButton } from '@design-factory/angular/button';
import { DfError, DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';

@Component({
  selector: 'df-demo-radio-mandatory',
  templateUrl: './radio-mandatory.html',
  imports: [DfButton, DfFormField, DfLabel, DfRadioGroup, DfRadio, DfError, FormField]
})
export class DfDemoRadioMandatory {
  private readonly model = signal('');

  readonly form = form(this.model, (schemaPath) => {
    required(schemaPath);
  });

  reset() {
    this.model.set('');
  }
}
