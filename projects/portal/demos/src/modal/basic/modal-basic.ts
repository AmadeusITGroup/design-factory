import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfModal, DfModalActions, DfModalBody, DfModalClose, DfModalHeader } from '@design-factory/angular/modal';

@Component({
  selector: 'df-demo-modal-basic',
  imports: [DfButton, DfModal, DfModalActions, DfModalBody, DfModalClose, DfModalHeader],
  template: `
    <button dfButton (click)="modal.open()">Open modal</button>

    <df-modal #modal>
      <ng-template>
        <df-modal-header>Save changes?</df-modal-header>

        <df-modal-body>Modal content</df-modal-body>

        <df-modal-actions>
          <button dfButton dfModalClose autofocus>Save changes</button>
        </df-modal-actions>
      </ng-template>
    </df-modal>
  `
})
export class DfDemoModalBasic {}
