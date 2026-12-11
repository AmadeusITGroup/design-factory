import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import {
  DfModal,
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalDismiss,
  DfModalHeader,
  DfModalSecondaryActions
} from '@design-factory/angular/modal';

@Component({
  selector: 'df-demo-modal-mobile',
  templateUrl: './modal-mobile.html',
  imports: [
    DfButton,
    DfModal,
    DfModalActions,
    DfModalBody,
    DfModalClose,
    DfModalDismiss,
    DfModalHeader,
    DfModalSecondaryActions
  ],
  host: { class: 'd-block p-5' }
})
export class DfDemoModalMobile {}
