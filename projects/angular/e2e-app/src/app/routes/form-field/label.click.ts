import { Component } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';
import { CustomCheckboxComponent } from '../../shared/custom-checkbox.component';

@Component({
  imports: [DfLabel, DfInput, CustomCheckboxComponent],
  template: `
    <div class="layout">
      <div class="field">
        <df-label [for]="clickInput">Text input label</df-label>
        <input id="click-input" dfInput #clickInput />
      </div>
      <div class="field">
        <df-label for="click-checkbox">Native checkbox label</df-label>
        <input id="click-checkbox" type="checkbox" />
      </div>
      <div class="field">
        <df-label [for]="customCheckbox">Custom checkbox label</df-label>
        <app-custom-checkbox #customCheckbox>Custom checkbox content</app-custom-checkbox>
      </div>
    </div>
  `,
  styles: `
    .layout,
    .field {
      display: flex;
      flex-direction: column;
    }

    .layout {
      width: 30rem;
      padding: var(--df-spacing-4);
      gap: var(--df-spacing-4);
    }

    .field {
      gap: var(--df-spacing-2);
    }
  `
})
export class LabelClick {}
