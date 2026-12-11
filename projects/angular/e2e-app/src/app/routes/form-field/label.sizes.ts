import { Component } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';

@Component({
  imports: [DfLabel],
  template: `
    <div class="layout" id="label-sizes">
      <df-label size="sm" required infoTooltip="bla" infoAriaLabel="bla">Small label</df-label>
      <df-label required infoTooltip="bla" infoAriaLabel="bla">Medium label</df-label>
      <df-label size="lg" required infoTooltip="bla" infoAriaLabel="bla">Large label</df-label>
    </div>
  `,
  styles: `
    .layout {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      padding: var(--df-spacing-4);
      gap: var(--df-spacing-3);
      width: max-content;
    }
  `
})
export class LabelSizes {}
