import { Component, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { DfCheckbox } from '@design-factory/angular/checkbox';
import { DfError, DfFormField } from '@design-factory/angular/form-field';

@Component({
  selector: 'df-demo-checkbox-mandatory',
  template: `
    <df-form-field>
      <df-checkbox [formField]="accepted">Accept terms</df-checkbox>
      <df-error on="required">You must accept the terms.</df-error>
    </df-form-field>
  `,
  imports: [DfCheckbox, DfError, DfFormField, FormField]
})
export class DfDemoCheckboxMandatory {
  private readonly model = signal(false);
  readonly accepted = form(this.model, (schemaPath) => required(schemaPath));
}
