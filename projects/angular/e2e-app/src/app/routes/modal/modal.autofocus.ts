import { afterNextRender, Component, viewChild } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfModal, DfModalActions, DfModalClose, DfModalHeader } from '@design-factory/angular/modal';

@Component({
  selector: 'app-modal-autofocus',
  imports: [DfButton, DfModal, DfModalActions, DfModalClose, DfModalHeader],
  template: `
    <df-modal #modal>
      <ng-template>
        <df-modal-header>Autofocus modal</df-modal-header>

        <df-modal-actions>
          <button dfButton dfModalClose="saved" autofocus>Save changes</button>
        </df-modal-actions>
      </ng-template>
    </df-modal>
  `
})
export class ModalAutofocus {
  private readonly modal = viewChild.required(DfModal);

  constructor() {
    afterNextRender(() => this.modal().open());
  }
}
