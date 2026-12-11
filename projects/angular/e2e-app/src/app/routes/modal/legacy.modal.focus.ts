import { Component, DestroyRef, inject, TemplateRef } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'app-legacy-modal-focus',
  template: `
    <button type="button" class="btn btn-primary" (click)="open(content)">Open modal</button>

    <ng-template #content let-close="close" let-dismiss="dismiss">
      <div class="modal-header">
        <h2 id="legacy-modal-focus-title" class="modal-title">Focus modal</h2>
        <button
          type="button"
          class="btn-close"
          aria-label="Close Focus modal"
          (click)="dismiss('close-button')"
        ></button>
      </div>

      <div class="modal-body">
        <p>Modal body text.</p>
      </div>

      <div class="modal-footer">
        <button type="button" class="btn btn-outline-primary" (click)="dismiss('cancel')">Cancel</button>
        <button type="button" class="btn btn-primary ms-auto" (click)="close('saved')">Save changes</button>
      </div>
    </ng-template>

    <button type="button" class="btn btn-outline-primary">After modal</button>
  `
})
export class LegacyModalFocus {
  readonly #destroyRef = inject(DestroyRef);
  readonly #modalService = inject(NgbModal);

  protected open(content: TemplateRef<unknown>): void {
    const modal = this.#modalService.open(content, {
      ariaLabelledBy: 'legacy-modal-focus-title'
    });
    void modal.result.catch(() => undefined);
    this.#destroyRef.onDestroy(() => modal.close());
  }
}
