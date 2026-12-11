import { afterNextRender, booleanAttribute, Component, computed, input, viewChild } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import {
  DfModal,
  DfModalActions,
  DfModalBody,
  DfModalClose,
  type DfModalDisableUserDismissal,
  DfModalDismiss,
  DfModalHeader,
  DfModalSecondaryActions
} from '@design-factory/angular/modal';

@Component({
  selector: 'app-modal-autoclose',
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
    <df-modal #modal [disableUserDismissal]="dismissalPolicy()">
      <ng-template>
        <df-modal-header>Autoclose modal</df-modal-header>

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
export class ModalAutoclose {
  readonly disableUserDismissal = input(false, { transform: booleanAttribute });
  readonly disableEscape = input(false, { transform: booleanAttribute });

  protected readonly dismissalPolicy = computed<DfModalDisableUserDismissal>(() => {
    if (this.disableUserDismissal()) {
      return true;
    }
    return this.disableEscape() ? (reason) => reason === 'escape' : false;
  });

  private readonly modal = viewChild.required(DfModal);

  constructor() {
    afterNextRender(() => this.modal().open());
  }
}
