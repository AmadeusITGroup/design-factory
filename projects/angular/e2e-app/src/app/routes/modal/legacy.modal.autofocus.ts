import { afterNextRender, Component, DestroyRef, inject, TemplateRef, viewChild } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'app-legacy-modal-autofocus',
  template: `
    <ng-template #content let-close="close" let-dismiss="dismiss">
      <div class="modal-header">
        <h2 id="legacy-modal-autofocus-title" class="modal-title">Autofocus modal</h2>
        <button
          type="button"
          class="btn-close"
          aria-label="Close Autofocus modal"
          (click)="dismiss('close-button')"
        ></button>
      </div>

      <div class="modal-footer">
        <button type="button" class="btn btn-primary" ngbAutofocus (click)="close('saved')">Save changes</button>
      </div>
    </ng-template>
  `
})
export class LegacyModalAutofocus {
  private readonly content = viewChild.required<TemplateRef<unknown>>('content');
  readonly #destroyRef = inject(DestroyRef);
  readonly #modalService = inject(NgbModal);

  constructor() {
    afterNextRender(() => {
      const modal = this.#modalService.open(this.content(), {
        ariaLabelledBy: 'legacy-modal-autofocus-title'
      });
      this.#destroyRef.onDestroy(() => modal.close());
    });
  }
}
