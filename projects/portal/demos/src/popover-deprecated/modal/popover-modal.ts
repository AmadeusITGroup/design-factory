import { DfButtonGroup } from '@design-factory/angular/buttongroup';
import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfPopoverConfig } from '@design-factory/design-factory/popover';
import { NgbPopover, NgbPopoverConfig } from '@ng-bootstrap/ng-bootstrap/popover';
import {
  DfModal,
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalDismiss,
  DfModalHeader
} from '@design-factory/angular/modal';

@Component({
  selector: 'df-demo-popover-deprecated-modal',
  templateUrl: './popover-modal.html',
  imports: [
    DfButton,
    DfButtonGroup,
    DfModal,
    DfModalActions,
    DfModalBody,
    DfModalClose,
    NgbPopover,
    NgTemplateOutlet,
    DfModalDismiss,
    DfModalHeader
  ],
  providers: [{ provide: NgbPopoverConfig, useClass: DfPopoverConfig }] //add provider
})
export class DfdPopoverModal {}
