import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfModal, DfModalBody, DfModalHeader } from '@design-factory/angular/modal';

@Component({
  selector: 'app-modal-scroll-lock',
  imports: [DfButton, DfModal, DfModalBody, DfModalHeader],
  styles: `
    :host {
      display: block;
      min-block-size: 1000px;
    }
  `,
  template: `
    <button dfButton (click)="modal.open()">Open modal</button>

    <df-modal #modal>
      <ng-template>
        <df-modal-header>Scroll lock modal</df-modal-header>

        <df-modal-body>
          <p>Short modal content.</p>
        </df-modal-body>
      </ng-template>
    </df-modal>
  `
})
export class ModalScrollLock {}
