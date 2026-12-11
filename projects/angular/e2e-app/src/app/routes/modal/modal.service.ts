import { Component, inject, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import {
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalHeader,
  DfModalService
} from '@design-factory/angular/modal';

@Component({
  imports: [DfButton, DfModalActions, DfModalBody, DfModalClose, DfModalHeader],
  template: `
    <df-modal-header>Service modal</df-modal-header>

    <df-modal-body>
      <p>Modal created with component content.</p>
    </df-modal-body>

    <df-modal-actions>
      <button dfButton dfModalClose="saved" autofocus>Save changes</button>
    </df-modal-actions>
  `
})
class ModalServiceContent {}

@Component({
  imports: [DfButton],
  template: `
    <button dfButton (click)="open()">Open service modal</button>

    @if (result()) {
      <p>{{ result() }}</p>
    }
  `
})
export class ModalService {
  readonly result = signal('');

  readonly #modalService = inject(DfModalService);

  open(): void {
    const ref = this.#modalService.open<string>(ModalServiceContent, { animated: false });

    void ref.outcome.then((outcome) => {
      if (outcome.status === 'closed') {
        this.result.set(`closed: ${outcome.result}`);
      }
    });
  }
}
