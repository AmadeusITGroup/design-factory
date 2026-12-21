import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfIcon } from '@design-factory/angular/icon';
import { DfModalActions, DfModalBody, DfModalClose, DfModalHeader } from '@design-factory/angular/modal';

@Component({
  selector: 'df-demo-modal-required',
  template: `
    <df-modal-header>
      <df-icon class="fa-solid fa-cookie-bite me-3" />
      We use cookies
    </df-modal-header>

    <df-modal-body>
      <p>
        We use essential cookies to make this service work. This Modal cannot be dismissed with the close button,
        Escape, or the backdrop.
      </p>
    </df-modal-body>

    <df-modal-actions>
      <button dfButton dfModalClose autofocus>Accept cookies</button>
    </df-modal-actions>
  `,
  imports: [DfButton, DfIcon, DfModalActions, DfModalBody, DfModalClose, DfModalHeader]
})
export class ModalRequired {}
