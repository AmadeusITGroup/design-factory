import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader } from '@design-factory/angular/popover';

@Component({
  selector: 'df-demo-popover-programmatic',
  templateUrl: './popover-programmatic.html',
  imports: [DfButton, DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader]
})
export class DfDemoPopoverProgrammatic {
  readonly opened = signal(false);
}
