import { Component, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { DfFormField, DfLabel, DfError } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-form-field-errors-full-control',
  template: `
    <df-form-field>
      <df-label>Required field, error shown on touched or untouched</df-label>
      <input dfInput [formField]="form" alwaysShowInvalid />
      @if (form().getError('required')) {
        <df-error>Field is required</df-error>
      }
    </df-form-field>
  `,
  imports: [DfFormField, DfLabel, DfInput, DfError, FormField]
})
export class DfDemoFormFieldErrorsFullControl {
  private readonly model = signal('');
  readonly form = form(this.model, (schemaPath) => {
    required(schemaPath);
  });
}
