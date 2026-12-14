import { DfButtonGroup } from '@design-factory/angular/buttongroup';
import { NgTemplateOutlet } from '@angular/common';
import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfListGroup, DfListGroupItemButton } from '@design-factory/angular/list-group';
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
    DfListGroup,
    DfListGroupItemButton,
    NgbPopover,
    NgTemplateOutlet,
    DfModalDismiss,
    DfModalHeader
  ],
  providers: [{ provide: NgbPopoverConfig, useClass: DfPopoverConfig }] //add provider
})
export class DfdPopoverModal {
  readonly selectedCategory = signal('Adults');
  readonly selectedPassengerTypeCode = signal('Adult');
}
