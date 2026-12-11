import { afterNextRender, Component, DestroyRef, inject, TemplateRef, viewChild } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'app-legacy-modal-basic',
  template: `
    <ng-template #content let-close="close" let-dismiss="dismiss">
      <div class="modal-header">
        <h2 id="legacy-modal-title" class="modal-title">Basic modal</h2>
        <button
          type="button"
          class="btn-close"
          aria-label="Close Basic modal"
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
  `
})
export class LegacyModalBasic {
  private readonly content = viewChild.required<TemplateRef<unknown>>('content');
  readonly #destroyRef = inject(DestroyRef);
  readonly #modalService = inject(NgbModal);

  constructor() {
    afterNextRender(() => {
      const modal = this.#modalService.open(this.content(), {
        ariaLabelledBy: 'legacy-modal-title'
      });
      this.#destroyRef.onDestroy(() => modal.close());
    });
  }
}
