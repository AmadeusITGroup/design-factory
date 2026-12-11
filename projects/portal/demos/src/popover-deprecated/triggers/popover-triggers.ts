import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfPopoverConfig } from '@design-factory/design-factory/popover';
import { NgbPopover, NgbPopoverConfig } from '@ng-bootstrap/ng-bootstrap/popover';

@Component({
  selector: 'df-demo-popover-deprecated-triggers',
  templateUrl: './popover-triggers.html',
  imports: [NgbPopover, DfButton, DfSeparator],
  providers: [{ provide: NgbPopoverConfig, useClass: DfPopoverConfig }] //add provider
})
export class DfdPopoverTriggers {}
