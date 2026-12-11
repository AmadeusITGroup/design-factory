import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfTooltip } from '@design-factory/angular/tooltip';

@Component({
  selector: 'df-demo-tooltip-placements',
  templateUrl: './tooltip-placements.html',
  imports: [DfButton, DfTooltip]
})
export class DfDemoTooltipPlacements {
  readonly tooltipContent = 'This is a fairly long tooltip message so the placement offset is easy to see.';
}
