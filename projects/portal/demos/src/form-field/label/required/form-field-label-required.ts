import { Component, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-form-field-label-required',
  template: `
    <df-form-field>
      <df-label>Mandatory label</df-label>
      <input dfInput [formField]="signalForm" />
    </df-form-field>
  `,
  imports: [DfFormField, DfLabel, DfInput, FormField]
})
export class DfDemoFormFieldLabelRequired {
  readonly model = signal('');
  readonly signalForm = form(this.model, (schemaPath) => {
    required(schemaPath);
  });
}
