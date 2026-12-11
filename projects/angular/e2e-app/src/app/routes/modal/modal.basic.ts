import { afterNextRender, Component, viewChild } from '@angular/core';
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
  selector: 'app-modal-basic',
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
  template: `
    <df-modal #modal>
      <ng-template>
        <df-modal-header>Basic modal</df-modal-header>

        <df-modal-body>
          <p>Modal body text.</p>
        </df-modal-body>

        <df-modal-actions>
          <df-modal-secondary-actions>
            <button dfButton dfModalDismiss appearance="outline">Cancel</button>
          </df-modal-secondary-actions>
          <button dfButton dfModalClose="saved">Save changes</button>
        </df-modal-actions>
      </ng-template>
    </df-modal>
  `
})
export class ModalBasic {
  private readonly modal = viewChild.required(DfModal);

  constructor() {
    afterNextRender(() => this.modal().open());
  }
}
