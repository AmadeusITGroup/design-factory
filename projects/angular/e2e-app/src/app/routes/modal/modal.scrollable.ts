import { afterNextRender, Component, viewChild } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfModal, DfModalActions, DfModalBody, DfModalClose, DfModalHeader } from '@design-factory/angular/modal';

@Component({
  selector: 'app-modal-scrollable',
  imports: [DfButton, DfModal, DfModalActions, DfModalBody, DfModalClose, DfModalHeader],
  styles: `
    .modal-scroll-block {
      min-block-size: 5rem;
      padding: var(--df-spacing-4);
      color: var(--df-color-neutral-soft-default-foreground);
      background-color: var(--df-color-neutral-soft-default-background);
    }

    .modal-scroll-block:first-child {
      color: var(--df-color-info-soft-default-foreground);
      background-color: var(--df-color-info-soft-default-background);
    }

    .modal-scroll-block:last-child {
      color: var(--df-color-success-soft-default-foreground);
      background-color: var(--df-color-success-soft-default-background);
    }
  `,
  template: `
    <df-modal #modal>
      <ng-template>
        <df-modal-header>Scrollable modal</df-modal-header>

        <df-modal-body id="modal-scroll-body">
          <div id="modal-scroll-start" class="modal-scroll-block">Beginning of scrollable content.</div>
          <div class="modal-scroll-block">First content block.</div>
          <div class="modal-scroll-block">Second content block.</div>
          <div class="modal-scroll-block">Third content block.</div>
          <div id="modal-scroll-end" class="modal-scroll-block">End of scrollable content.</div>
        </df-modal-body>

        <df-modal-actions id="modal-scroll-actions">
          <button dfButton dfModalClose>Done</button>
        </df-modal-actions>
      </ng-template>
    </df-modal>
  `
})
export class ModalScrollable {
  private readonly modal = viewChild.required(DfModal);

  constructor() {
    afterNextRender(() => this.modal().open());
  }
}
