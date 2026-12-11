import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfModal, DfModalActions, DfModalBody, DfModalClose, DfModalHeader } from '@design-factory/angular/modal';

@Component({
  selector: 'df-demo-modal-presentation',
  templateUrl: './modal-presentation.html',
  imports: [DfButton, DfModal, DfModalActions, DfModalBody, DfModalClose, DfModalHeader]
})
export class DfDemoModalPresentation {}
