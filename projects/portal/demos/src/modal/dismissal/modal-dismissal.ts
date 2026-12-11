import { Component, inject } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfModalService } from '@design-factory/angular/modal';
import { ModalDefault } from './modal-default';
import { ModalRequired } from './modal-required';
import { ModalSelective } from './modal-selective';

@Component({
  selector: 'df-demo-modal-dismissal',
  template: `
    <div class="d-flex flex-wrap gap-3">
      <button dfButton appearance="outline" (click)="openDefault()">Default</button>
      <button dfButton appearance="outline" (click)="openRequired()">Require completion</button>
      <button dfButton appearance="outline" (click)="openSelective()">Selective dismissal</button>
    </div>
  `,
  imports: [DfButton]
})
export class DfDemoModalDismissal {
  private readonly modalService = inject(DfModalService);

  protected openDefault(): void {
    this.modalService.open(ModalDefault);
  }

  protected openRequired(): void {
    this.modalService.open(ModalRequired, { disableUserDismissal: true });
  }

  protected openSelective(): void {
    this.modalService.open(ModalSelective, { disableUserDismissal: (reason) => reason === 'backdrop' });
  }
}
