import { Component } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  imports: [DfLabel, DfInput],
  template: `
    <div class="layout">
      <df-label
        [for]="tooltipInput"
        infoTooltip="Use the value shown on your travel document"
        infoAriaLabel="More information about travel document value"
      >
        Travel document value
      </df-label>
      <input id="tooltip-input" dfInput #tooltipInput />
    </div>
  `,
  styles: `
    .layout {
      display: flex;
      width: 30rem;
      flex-direction: column;
      padding: var(--df-spacing-4);
      gap: var(--df-spacing-2);
    }
  `
})
export class LabelTooltip {}
