import {
  afterNextRender,
  booleanAttribute,
  Component,
  DestroyRef,
  inject,
  input,
  TemplateRef,
  viewChild
} from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'app-legacy-modal-position',
  template: `
    <ng-template #content let-dismiss="dismiss">
      <div class="modal-header">
        <h2 id="legacy-modal-position-title" class="modal-title">Positioned modal</h2>
        <button
          type="button"
          class="btn-close"
          aria-label="Close Positioned modal"
          (click)="dismiss('close-button')"
        ></button>
      </div>
    </ng-template>
  `
})
export class LegacyModalPosition {
  readonly centered = input(false, { transform: booleanAttribute });

  private readonly content = viewChild.required<TemplateRef<unknown>>('content');
  readonly #destroyRef = inject(DestroyRef);
  readonly #modalService = inject(NgbModal);

  constructor() {
    afterNextRender(() => {
      const modal = this.#modalService.open(this.content(), {
        ariaLabelledBy: 'legacy-modal-position-title',
        centered: this.centered()
      });
      this.#destroyRef.onDestroy(() => modal.close());
    });
  }
}
