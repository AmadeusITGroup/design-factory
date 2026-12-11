import { afterNextRender, Component, input, viewChild } from '@angular/core';
import { DfModal, DfModalBody, DfModalHeader, type DfModalType } from '@design-factory/angular/modal';

const TYPE_LABELS: Record<DfModalType, string> = {
  default: 'Default',
  info: 'Info',
  warning: 'Warning',
  error: 'Error'
};

@Component({
  selector: 'app-modal-types',
  imports: [DfModal, DfModalBody, DfModalHeader],
  template: `
    <df-modal #modal [type]="type()">
      <ng-template>
        <df-modal-header>{{ typeLabels[type()] }} modal</df-modal-header>

        <df-modal-body>
          <p>Modal body text.</p>
        </df-modal-body>
      </ng-template>
    </df-modal>
  `
})
export class ModalTypes {
  readonly type = input<DfModalType>('default');
  protected readonly typeLabels = TYPE_LABELS;

  private readonly modal = viewChild.required(DfModal);

  constructor() {
    afterNextRender(() => this.modal().open());
  }
}
