import { Component, signal } from '@angular/core';
import { FormRoot, FormField, form, maxLength, minLength, pattern, required } from '@angular/forms/signals';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';
import { DfButton } from '@design-factory/angular/button';

@Component({
  imports: [FormRoot, FormField, DfFormField, DfLabel, DfError, DfHint, DfInput, DfButton],
  template: `
    <form class="form-layout" [formRoot]="form" autocomplete="off">
      <df-form-field>
        <df-label>Mandatory field</df-label>
        <input dfInput type="text" [formField]="form.textField" />
        <df-error on="required">Please provide the field.</df-error>
        <df-error on="minLength maxLength">Field must be between 8 and 20 characters long.</df-error>
        <df-error on="pattern">Field must contain only alphanumeric characters.</df-error>
        <df-hint>Please fill out, must be 8-20 characters long.</df-hint>
        <df-hint>This is required to process your request.</df-hint>
      </df-form-field>
      <div><button dfButton type="submit">Submit</button></div>
    </form>
  `,
  styles: `
    .form-layout {
      display: flex;
      flex-direction: column;
      padding: var(--df-spacing-3);
      gap: var(--df-spacing-5);
    }
  `
})
export class FormFieldInputBasic {
  private readonly model = signal({ textField: '' });
  readonly form = form(
    this.model,
    (schemaPath) => {
      required(schemaPath.textField);
      minLength(schemaPath.textField, 8);
      maxLength(schemaPath.textField, 20);
      pattern(schemaPath.textField, /^[a-zA-Z0-9]+$/);
    },
    {
      submission: {
        action: async (field) => {
          console.log('Form Submitted', field().value());
          return Promise.resolve();
        },
        ignoreValidators: 'none'
      }
    }
  );
}
