import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfTooltip } from '@design-factory/angular/tooltip';

@Component({
  selector: 'app-tooltip-interactions',
  imports: [DfTooltip, DfButton],
  styles: `
    .button-container {
      display: flex;
      gap: 0.5rem;
      min-height: 250px;
      min-width: 750px;
      justify-content: center;
      align-items: center;
    }
  `,
  template: `
    <div class="button-container">
      <button dfButton variant="primary" appearance="outline">Before</button>
      <button dfButton variant="primary" appearance="outline" dfTooltip="Tooltip">Button</button>
    </div>
  `
})
export class TooltipInteractions {}
