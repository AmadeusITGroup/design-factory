import { booleanAttribute, Component, input, linkedSignal } from '@angular/core';
import { disabled, form, FormField, readonly, required } from '@angular/forms/signals';
import { DfError, DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfSelect } from '@design-factory/angular/select';

@Component({
  imports: [FormField, DfError, DfFormField, DfLabel, DfSelect],
  template: `
    <form class="select-example">
      <df-form-field>
        <df-label>Cities</df-label>
        <df-select [options]="options" [formField]="field" [clearable]="clearable()" placeholder="Select cities" />
        <df-error on="required">A city is required</df-error>
      </df-form-field>
      <button type="button">After select</button>
      <output aria-label="Model">{{ value() }}</output>
    </form>
  `,
  styles: `
    .select-example {
      display: flex;
      flex-direction: column;
      align-items: start;
      gap: var(--df-spacing-5);
      padding: var(--df-spacing-3);
    }

    df-form-field {
      width: 320px;
      max-width: 100%;
    }
  `
})
export class SelectSingleBasic {
  readonly model = input<string | null>(null);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly clearable = input(true, {
    transform: (value: unknown) => (value === undefined ? true : booleanAttribute(value))
  });
  readonly value = linkedSignal(() => this.model() ?? null);
  readonly field = form(this.value, (schema) => {
    disabled(schema, { when: this.disabled });
    readonly(schema, { when: this.readonly });
    required(schema);
  });
  readonly options = [
    { value: 'paris', label: 'Paris' },
    { value: 'london', label: 'London' },
    { value: 'lyon', label: 'Lyon' },
    { value: 'rome', label: 'Rome' },
    { value: 'berlin', label: 'Berlin', disabled: true }
  ];
}
