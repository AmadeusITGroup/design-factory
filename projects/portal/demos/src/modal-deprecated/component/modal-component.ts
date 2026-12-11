import { Component, inject } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'df-demo-modal-deprecated-content',
  imports: [DfButton],
  template: `
    <div class="modal-header">
      <h2 [id]="headingId" class="modal-title">Modal with components as content</h2>
      <button
        type="button"
        class="btn-close"
        aria-label="Close Modal with components as content"
        (click)="activeModal.dismiss('Cross click')"
      ></button>
    </div>
    <div class="modal-body">
      <p class="text-center">Hello, {{ name }}!</p>
    </div>
    <div class="modal-footer">
      <button dfButton appearance="outline" class="me-5" (click)="activeModal.close('Close click')">Close</button>
      <button dfButton (click)="activeModal.close('Close click')">Ok</button>
    </div>
  `
})
export class NgbdModalContent {
  name = '';
  headingId = '';
  readonly activeModal = inject(NgbActiveModal);
}

@Component({
  selector: 'df-demo-modal-deprecated-component',
  templateUrl: './modal-component.html',
  imports: [DfButton]
})
export class NgbdModalComponent {
  readonly headingId = 'modal-title-id';
  private readonly modalService = inject(NgbModal);

  open() {
    const componentInstance = this.modalService.open(NgbdModalContent, { ariaLabelledBy: this.headingId })
      .componentInstance as NgbdModalContent;
    componentInstance.name = 'World';
    componentInstance.headingId = this.headingId;
  }
}
