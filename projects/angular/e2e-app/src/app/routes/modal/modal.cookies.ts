import { afterNextRender, Component, viewChild } from '@angular/core';
import { DfIcon } from '@design-factory/angular/icon';
import { DfModal, DfModalHeader } from '@design-factory/angular/modal';

@Component({
  selector: 'app-modal-cookies',
  imports: [DfIcon, DfModal, DfModalHeader],
  template: `
    <df-modal #modal hideCloseButton>
      <ng-template>
        <df-modal-header><df-icon class="fa-light fa-cookie-bite" />Cookies</df-modal-header>
      </ng-template>
    </df-modal>
  `
})
export class ModalCookies {
  private readonly modal = viewChild.required(DfModal);

  constructor() {
    afterNextRender(() => this.modal().open());
  }
}
