import { booleanAttribute, Component, input, linkedSignal } from '@angular/core';
import { disabled, form, FormField, minLength, readonly, required } from '@angular/forms/signals';
import { DfError, DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfMultiSelect } from '@design-factory/angular/select';

@Component({
  imports: [DfMultiSelect, DfFormField, DfLabel, DfError, FormField],
  template: `
    <form class="select-example">
      <df-form-field>
        <df-label>Cities</df-label>
        <df-multi-select
          [options]="options"
          [formField]="field"
          [clearable]="clearable()"
          placeholder="Select one or more value"
        />
        <df-error on="minLength">At least one city is required</df-error>
      </df-form-field>
      <button type="button">After select</button>
      <output aria-label="Model">{{ value().join(',') }}</output>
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
export class SelectMultiBasic {
  readonly model = input('');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly clearable = input(true, {
    transform: (value: unknown) => (value === undefined ? true : booleanAttribute(value))
  });
  readonly value = linkedSignal(() => (this.model() ?? '').split(',').filter(Boolean));
  readonly field = form(this.value, (schema) => {
    disabled(schema, { when: this.disabled });
    readonly(schema, { when: this.readonly });
    required(schema);
    minLength(schema, 1);
  });
  readonly options = [
    { value: 'biot', label: 'BiotBiotBiotBiotBiotBiotBiotBiotBiotBiotBiotBiotBiotBiotBiotBiotBiotBiot' },
    { value: 'nice', label: 'Nice' },
    { value: 'antibes', label: 'Antibes', disabled: true },
    { value: 'cannes', label: 'Cannes' },
    { value: 'grasse', label: 'Grasse' },
    { value: 'vallauris', label: 'Vallauris' },
    ...Array.from('abcdefghijklmnopqrstuvwxyz', (value) => ({ value, label: `City ${value.toUpperCase()}` }))
  ];
}
