import { Component } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfSelect } from '@design-factory/angular/select';

@Component({
  imports: [DfFormField, DfLabel, DfSelect],
  template: `
    <div class="select-sizes">
      @for (size of sizes; track size) {
        <section [attr.aria-labelledby]="size + '-heading'">
          <h2 [id]="size + '-heading'" class="select-size-heading">{{ size }}</h2>
          <div class="select-size-fields">
            <df-form-field [size]="size">
              <df-label>Single selection</df-label>
              <df-select [id]="size + '-single'" [options]="options" value="nice" clearable />
            </df-form-field>
            <df-form-field [size]="size">
              <df-label>Empty single selection</df-label>
              <df-select [id]="size + '-empty'" [options]="options" placeholder="Select a value" clearable />
            </df-form-field>
          </div>
        </section>
      }
    </div>
  `,
  styles: `
    .select-sizes {
      display: grid;
      gap: var(--df-spacing-7);
      padding: var(--df-spacing-4);
    }

    .select-size-heading {
      margin-block: 0 var(--df-spacing-3);
      font-size: var(--df-typo-sizing-default);
    }

    .select-size-fields {
      display: flex;
      flex-wrap: wrap;
      gap: var(--df-spacing-6);
      align-items: start;

      df-form-field {
        width: 320px;
        max-width: 100%;
      }
    }
  `
})
export class SelectSingleSizes {
  readonly sizes = ['sm', 'md', 'lg'] as const;
  readonly options = [
    { value: 'biot', label: 'Biot' },
    { value: 'nice', label: 'Nice' },
    { value: 'antibes', label: 'Antibes' }
  ];
}
