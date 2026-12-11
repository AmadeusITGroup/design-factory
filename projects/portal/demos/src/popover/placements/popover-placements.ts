import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader } from '@design-factory/angular/popover';
import type { DfPopoverPlacement } from '@design-factory/angular/popover';

@Component({
  selector: 'df-demo-popover-placements',
  templateUrl: './popover-placements.html',
  imports: [DfButton, DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader]
})
export class DfDemoPopoverPlacements {
  readonly shortcuts: DfPopoverPlacement[] = ['auto', 'vertical', 'horizontal'];
  readonly verticalPlacements: DfPopoverPlacement[] = [
    'top',
    'top-start',
    'top-end',
    'bottom',
    'bottom-start',
    'bottom-end'
  ];
  readonly horizontalPlacements: DfPopoverPlacement[] = [
    'end',
    'end-end',
    'end-start',
    'start',
    'start-end',
    'start-start'
  ];
}
