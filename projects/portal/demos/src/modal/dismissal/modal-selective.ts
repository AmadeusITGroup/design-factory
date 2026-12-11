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

@Component({
  selector: 'df-demo-modal-selective',
  template: `
    <df-modal-header>Selective dismissal</df-modal-header>

    <df-modal-body>
      <p>
        Backdrop dismissal is disabled. Cancel, the close button, and Escape can still dismiss this Modal. Successful
        completion and programmatic dismissal bypass the policy.
      </p>
    </df-modal-body>

    <df-modal-actions>
      <df-modal-secondary-actions>
        <button dfButton dfModalDismiss appearance="outline">Cancel</button>
      </df-modal-secondary-actions>
      <button dfButton dfModalClose autofocus>Save changes</button>
    </df-modal-actions>
  `,
  imports: [DfButton, DfModalActions, DfModalBody, DfModalClose, DfModalDismiss, DfModalHeader, DfModalSecondaryActions]
})
export class ModalSelective {}
