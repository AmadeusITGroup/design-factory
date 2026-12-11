import { afterNextRender, booleanAttribute, Component, input, viewChild } from '@angular/core';
import { DfModal, DfModalHeader } from '@design-factory/angular/modal';

@Component({
  selector: 'app-modal-position',
  imports: [DfModal, DfModalHeader],
  template: `
    <df-modal #modal [centered]="centered()">
      <ng-template>
        <df-modal-header>Positioned modal</df-modal-header>
      </ng-template>
    </df-modal>
  `
})
export class ModalPosition {
  readonly centered = input(false, { transform: booleanAttribute });

  private readonly modal = viewChild.required(DfModal);

  constructor() {
    afterNextRender(() => this.modal().open());
  }
}
