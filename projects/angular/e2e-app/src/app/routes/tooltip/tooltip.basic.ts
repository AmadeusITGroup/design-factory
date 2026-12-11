import { Component, input } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfTooltip, DfTooltipPlacementArray, type DfTooltipSize } from '@design-factory/angular/tooltip';

@Component({
  selector: 'app-tooltip-basic',
  imports: [DfTooltip, DfButton],
  styles: `
    .button-container {
      display: flex;
      min-height: 250px;
      min-width: 750px;
      justify-content: center;
      align-items: center;
    }
  `,
  template: `
    <div class="button-container">
      <button
        dfButton
        variant="primary"
        appearance="outline"
        dfTooltip="Very long tooltip message that needs several lines to fit everything in."
        [dfTooltipPlacement]="placement()"
        [dfTooltipSize]="size()"
      >
        Button
      </button>
    </div>
  `
})
export class TooltipBasic {
  readonly placement = input<DfTooltipPlacementArray>('auto');
  readonly size = input<DfTooltipSize>('md');
}
