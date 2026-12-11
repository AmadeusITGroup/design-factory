import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import {
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalDismiss,
  DfModalHeader,
  DfModalSecondaryActions
} from '@design-factory/angular/modal';

export interface SaveResult {
  saved: boolean;
}

@Component({
  selector: 'df-demo-modal-outcome-content',
  template: `
    <df-modal-header>Save changes?</df-modal-header>

    <df-modal-body>
      <p>Complete the Modal or dismiss it using Cancel, the close button, Escape, or the backdrop.</p>
    </df-modal-body>

    <df-modal-actions>
      <df-modal-secondary-actions>
        <button dfButton dfModalDismiss appearance="outline">Cancel</button>
      </df-modal-secondary-actions>
      <button dfButton [dfModalClose]="result" autofocus>Save changes</button>
    </df-modal-actions>
  `,
  imports: [DfButton, DfModalActions, DfModalBody, DfModalClose, DfModalDismiss, DfModalHeader, DfModalSecondaryActions]
})
export class ModalOutcomeContent {
  protected readonly result: SaveResult = { saved: true };
}
