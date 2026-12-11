import { Component, input } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import {
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalDismiss,
  DfModalHeader,
  DfModalSecondaryActions
} from '@design-factory/angular/modal';

@Component({
  selector: 'df-demo-modal-component-content',
  templateUrl: './modal-component-content.html',
  imports: [DfButton, DfModalActions, DfModalBody, DfModalClose, DfModalDismiss, DfModalHeader, DfModalSecondaryActions]
})
export class ModalComponentContent {
  readonly heading = input.required<string>();
  protected readonly result = { saved: true };
}
