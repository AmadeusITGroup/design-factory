import { Component, viewChild } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfModal, DfModalBody, DfModalHeader } from '@design-factory/angular/modal';
import { ModalLazyContent } from './lazy/modal.lazy-content';

@Component({
  selector: 'app-modal-lazy',
  imports: [DfButton, DfModal, DfModalBody, DfModalHeader, ModalLazyContent],
  template: `
    <button dfButton (click)="open()">Open lazy modal</button>

    <df-modal #modal>
      <ng-template>
        <df-modal-header>Lazy modal</df-modal-header>

        <df-modal-body>
          <p>Lazy modal content.</p>

          @defer (on immediate) {
            <app-modal-lazy-content />
          }
        </df-modal-body>
      </ng-template>
    </df-modal>
  `
})
export class ModalLazy {
  private readonly modal = viewChild.required(DfModal);

  open(): void {
    this.modal().open();
  }
}
