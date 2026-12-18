import { Component, signal } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfSelect } from '@design-factory/angular/select';

@Component({
  imports: [DfSelect, DfFormField, DfLabel],
  template: `
    <div class="select-popup-width">
      <df-form-field>
        <df-label>Trigger width</df-label>
        <df-select [options]="options" [(value)]="value" />
      </df-form-field>
      <df-form-field>
        <df-label>Content width</df-label>
        <df-select [options]="options" [(value)]="value" popupWidth="content" />
      </df-form-field>
      <df-form-field>
        <df-label>Capped content width</df-label>
        <df-select [options]="longOptions" [(value)]="value" popupWidth="content" />
      </df-form-field>
    </div>
  `,
  styles: `
    .select-popup-width {
      display: flex;
      flex-direction: column;
      gap: var(--df-spacing-4);
      padding: var(--df-spacing-4);
    }

    df-form-field {
      width: 140px;
    }
  `
})
export class SelectPopupWidth {
  readonly options = [
    { value: 'nice', label: 'Nice' },
    { value: 'saint-paul', label: 'Saint-Paul-de-Vence' },
    { value: 'villeneuve', label: 'Villeneuve-Loubet' }
  ];
  readonly longOptions = [
    ...this.options,
    {
      value: 'long',
      label:
        'A very long option label that does not fit in the viewport and therefore wraps inside the popup instead of overflowing'
    }
  ];

  readonly value = signal<string | null>('saint-paul');
}
