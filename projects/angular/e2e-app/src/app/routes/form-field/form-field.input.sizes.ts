import { Component, signal } from '@angular/core';
import { FormField, form, pattern, required } from '@angular/forms/signals';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  imports: [FormField, DfFormField, DfLabel, DfError, DfHint, DfInput],
  template: `
    <div class="form-container">
      <form class="form-layout" novalidate autocomplete="off">
        <df-form-field size="sm">
          <df-label infoTooltip="more info">Mandatory field</df-label>
          <input dfInput [formField]="form" type="text" />
          <df-error on="required">Please provide the field.</df-error>
          <df-error on="minlength maxlength">Field must be between 8 and 20 characters long.</df-error>
          <df-error on="pattern">Field must contain only alphanumeric characters.</df-error>
          <df-hint>Please fill out, must be 8-20 characters long.</df-hint>
          <df-hint>This is required to process your request.</df-hint>
        </df-form-field>
      </form>
      <form class="form-layout" novalidate autocomplete="off">
        <df-form-field>
          <df-label infoTooltip="more info">Mandatory field</df-label>
          <input dfInput [formField]="form" type="text" />
          <df-error on="required">Please provide the field.</df-error>
          <df-error on="minlength maxlength">Field must be between 8 and 20 characters long.</df-error>
          <df-error on="pattern">Field must contain only alphanumeric characters.</df-error>
          <df-hint>Please fill out, must be 8-20 characters long.</df-hint>
          <df-hint>This is required to process your request.</df-hint>
        </df-form-field>
      </form>
      <form class="form-layout" novalidate autocomplete="off">
        <df-form-field size="lg">
          <df-label infoTooltip="more info">Mandatory field</df-label>
          <input dfInput [formField]="form" type="text" />
          <df-error on="required">Please provide the field.</df-error>
          <df-error on="minlength maxlength">Field must be between 8 and 20 characters long.</df-error>
          <df-error on="pattern">Field must contain only alphanumeric characters.</df-error>
          <df-hint>Please fill out, must be 8-20 characters long.</df-hint>
          <df-hint>This is required to process your request.</df-hint>
        </df-form-field>
      </form>
    </div>
  `,
  styles: `
    .form-container {
      display: flex;
      flex-direction: column;
      padding: var(--df-spacing-3);
      gap: var(--df-spacing-5);
    }
  `
})
export class FormFieldInputSizes {
  private readonly model = signal('testa/a');
  readonly form = form(this.model, (schemaPath) => {
    required(schemaPath);
    pattern(schemaPath, /^[a-zA-Z0-9]+$/);
  });

  constructor() {
    this.form().markAsTouched();
  }
}
