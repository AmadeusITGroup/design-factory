import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfCard, DfCardBody } from '@design-factory/angular/card';
import { DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader } from '@design-factory/angular/popover';

@Component({
  selector: 'df-demo-popover-container',
  templateUrl: './popover-container.html',
  imports: [DfButton, DfCard, DfCardBody, DfPopover, DfPopoverAnchor, DfPopoverBody, DfPopoverHeader]
})
export class DfDemoPopoverContainer {}
