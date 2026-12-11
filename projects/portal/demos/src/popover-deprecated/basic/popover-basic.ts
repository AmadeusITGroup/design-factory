import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPopoverConfig } from '@design-factory/design-factory/popover';
import { NgbPopover, NgbPopoverConfig } from '@ng-bootstrap/ng-bootstrap/popover';

@Component({
  selector: 'df-demo-popover-deprecated-basic',
  templateUrl: './popover-basic.html',
  imports: [NgbPopover, DfButton],
  providers: [{ provide: NgbPopoverConfig, useClass: DfPopoverConfig }] //add provider
})
export class DfdPopoverBasic {}
