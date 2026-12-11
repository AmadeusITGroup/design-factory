import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader } from '@design-factory/angular/popover';
import type { DfPopoverSize } from '@design-factory/angular/popover';

interface PopoverSizeDemo {
  label: string;
  size: DfPopoverSize;
}

@Component({
  selector: 'df-demo-popover-sizes',
  templateUrl: './popover-sizes.html',
  imports: [DfButton, DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader]
})
export class DfDemoPopoverSizes {
  readonly sizes: PopoverSizeDemo[] = [
    { label: 'Small', size: 'sm' },
    { label: 'Medium', size: 'md' },
    { label: 'Large', size: 'lg' }
  ];
}
