import { Component, signal } from '@angular/core';
import { FormRoot, FormField, form, max, min, required } from '@angular/forms/signals';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';
import { DfNumberInput } from '@design-factory/angular/input';
import { DfButton } from '@design-factory/angular/button';

@Component({
  imports: [FormRoot, FormField, DfFormField, DfLabel, DfError, DfHint, DfNumberInput, DfButton],
  template: `
    <form class="form-layout" [formRoot]="form" autocomplete="off">
      <df-form-field>
        <df-label>Mandatory field</df-label>
        <input dfNumberInput [formField]="form" />
        <df-error on="required">Please provide the field.</df-error>
        <df-error on="min max">Field must be between 0 and 1000.</df-error>
        <df-error on="parse">Field must be a valid number.</df-error>
        <df-hint>Please fill out, must be a valid number between 0 and 1000.</df-hint>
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
export class FormFieldNumberInputBasic {
  private readonly model = signal<number | null>(null);
  readonly form = form(
    this.model,
    (schemaPath) => {
      required(schemaPath);
      min(schemaPath, 0);
      max(schemaPath, 1000);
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
