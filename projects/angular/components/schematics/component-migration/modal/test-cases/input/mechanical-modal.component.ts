import { Component, inject, TemplateRef } from '@angular/core';
import {
  ModalDismissReasons,
  NgbActiveModal,
  NgbModal,
  NgbModalModule,
  NgbModalOptions,
  NgbModalRef,
  NgbModalUpdatableOptions
} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-mechanical-modal',
  imports: [NgbModalModule],
  styles: '.modal-content { min-height: 20rem; }',
  styleUrl: './mechanical-modal.component.scss',
  template: `
    <ng-template #confirm let-c="close" let-d="dismiss">
      <div class="modal-header">
        <h4 class="modal-title" i18n>Delete item?</h4>
        <button type="button" class="btn-close" aria-label="Close dialog" (click)="d('Cross click')"></button>
      </div>
      <section class="modal-body content-layout">
        This action cannot be undone.
      </section>
      <footer class="modal-footer">
        <button type="button" class="me-auto" (click)="d('cancel')">Cancel</button>
        <button type="button" ngbAutofocus (click)="c({ deleted: true })">Delete</button>
        <button type="button" (click)="save(); c()">Save and close</button>
        <button type="button" (click)="d('permission-denied')">Reject</button>
      </footer>
    </ng-template>
  `
})
export class MechanicalModalComponent {
  private readonly modal = inject(NgbModal);

  open(
    content: TemplateRef<unknown>,
    width: string,
    size: NgbModalOptions['size'],
    externalOptions: NgbModalOptions
  ): void {
    const options: NgbModalOptions = {
      animation: false,
      size: 'lg',
      backdrop: 'static',
      keyboard: false,
      scrollable: true,
      centered: true
    };
    const dynamicOptions: NgbModalOptions = { size: width };
    const shorthandOptions: NgbModalOptions = { size };
    const assertedOptions = { backdrop: 'static', size: 'sm' } as NgbModalOptions;
    const updateOptions: NgbModalUpdatableOptions = { centered: true, size: 'sm' };
    const ref: NgbModalRef = this.modal.open(content, options);

    void ref.result.then((value) => this.saved(value), (reason) => this.dismissed(reason));
    void ref.result.finally(() => this.finished());
    ref.closed.subscribe((value) => this.saved(value));
    ref.dismissed.subscribe((reason) => this.dismissed(reason));
    ref.shown.subscribe(() => this.shown());
    ref.hidden.subscribe(() => this.finished());
    ref.componentInstance.item = this.item;
    ref.componentInstance.saved.subscribe(() => this.saved(true));
    ref.update({ size: 'sm' });
    ref.update(updateOptions);
    ref.dismiss('permission-denied');
    this.modal.dismissAll('shutdown');
    void this.modal.activeInstances;
    void this.modal.open(content, dynamicOptions);
    void this.modal.open(content, shorthandOptions);
    void this.modal.open(content, assertedOptions);
    void this.modal.open(content, externalOptions);
  }

  describeDismissal(reason: unknown): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'escape';
    }
    if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'backdrop';
    }
    return 'other';
  }

  protected readonly item = { id: 1 };
  private saved(_value: unknown): void {}
  private dismissed(_reason: unknown): void {}
  private finished(): void {}
  private shown(): void {}
}

@Component({ template: '' })
export class MechanicalModalContentComponent {
  constructor(public readonly activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss('cancel');
  }
}

@Component({ template: '' })
export class InjectedModalContentComponent {
  private readonly activeModal: NgbActiveModal = inject(NgbActiveModal);

  close(): void {
    this.activeModal.close();
  }
}
