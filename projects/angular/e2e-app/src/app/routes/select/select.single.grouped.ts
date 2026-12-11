import { Component, signal } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import {
  DfOption,
  DfOptionGroup,
  DfSelect,
  DfSelectFooterTemplate,
  DfSelectHeaderTemplate,
  DfSelectValueTemplate
} from '@design-factory/angular/select';

@Component({
  imports: [
    DfFormField,
    DfLabel,
    DfSelect,
    DfOption,
    DfOptionGroup,
    DfSelectHeaderTemplate,
    DfSelectFooterTemplate,
    DfSelectValueTemplate
  ],
  template: `
    <div class="select-example">
      <df-form-field>
        <df-label>Payment method</df-label>
        <df-select [(value)]="value" placeholder="Choose a payment method" clearable>
          <df-option value="cash">Cash</df-option>
          <df-option-group label="Cards">
            <df-option value="visa" label="Visa Credit card"><strong>Visa</strong>&nbsp;Credit card</df-option>
            <df-option value="mastercard" disabled>Mastercard</df-option>
          </df-option-group>
          <ng-template dfSelectValue let-option>
            <strong>{{ option.label }}</strong>
          </ng-template>
          <ng-template dfSelectHeader>
            <div class="select-popup-header">Available payment methods</div>
          </ng-template>
          <ng-template dfSelectFooter>
            <div class="select-popup-footer">Choose a payment method from the list above.</div>
          </ng-template>
        </df-select>
      </df-form-field>
    </div>
  `,
  styles: `
    .select-example {
      padding: var(--df-spacing-3);
    }

    df-form-field {
      width: 320px;
      max-width: 100%;
    }

    .select-popup-header,
    .select-popup-footer {
      padding: var(--df-spacing-3) var(--df-spacing-5);
    }

    .select-popup-header {
      border-block-end: 1px solid var(--df-color-inert-neutral-main-border);
      font-weight: var(--df-typo-weight-bold);
    }

    .select-popup-footer {
      border-block-start: 1px solid var(--df-color-inert-neutral-main-border);
      font-size: var(--df-typo-sizing-small);
    }
  `
})
export class SelectSingleGrouped {
  readonly value = signal<string | null>('visa');
}
