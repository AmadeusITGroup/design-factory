import { Component, signal } from '@angular/core';
import { FormField, form, pattern, required } from '@angular/forms/signals';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';
import { DfInput, DfInputGroup } from '@design-factory/angular/input';
import { DfIcon } from '@design-factory/angular/icon';

@Component({
  imports: [FormField, DfFormField, DfLabel, DfError, DfHint, DfInput, DfInputGroup, DfIcon],
  template: `
    <div class="form-container">
      <df-form-field orientation="horizontal">
        <df-label infoTooltip="Mandatory field has to be filled to proceed" infoAriaLabel="Show more information"
          >Mandatory field</df-label
        >
        <input dfInput [formField]="form" type="text" />
        <df-error on="required">Please provide the field.</df-error>
        <df-error on="pattern">Field must contain only alphanumeric characters.</df-error>
        <df-hint>Please provide the field.</df-hint>
      </df-form-field>
      <df-form-field orientation="horizontal">
        <df-label infoTooltip="Mandatory field has to be filled to proceed" infoAriaLabel="Show more information"
          >Mandatory field</df-label
        >
        <df-input-group>
          <df-icon class="fal fa-search" />
          <input dfInput [formField]="form" type="search" />
        </df-input-group>
        <df-error on="required">Please provide the field.</df-error>
        <df-error on="pattern">Field must contain only alphanumeric characters.</df-error>
        <df-hint>Please provide the field.</df-hint>
      </df-form-field>
    </div>
  `,
  styles: `
    .form-container {
      padding: var(--df-spacing-3);
      display: flex;
      flex-direction: column;
      gap: var(--df-spacing-5);
    }
  `
})
export class FormFieldInputHorizontal {
  private readonly model = signal('testa/a');
  readonly form = form(this.model, (schemaPath) => {
    required(schemaPath);
    pattern(schemaPath, /^[a-zA-Z0-9]+$/);
  });

  constructor() {
    this.form().markAsTouched();
  }
}
