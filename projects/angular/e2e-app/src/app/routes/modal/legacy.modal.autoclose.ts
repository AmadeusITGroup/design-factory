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
  selector: 'app-legacy-modal-autoclose',
  template: `
    <ng-template #content let-close="close" let-dismiss="dismiss">
      <div class="modal-header">
        <h2 id="legacy-modal-autoclose-title" class="modal-title">Autoclose modal</h2>
        @if (!disableUserDismissal()) {
          <button
            type="button"
            class="btn-close"
            aria-label="Close Autoclose modal"
            (click)="dismiss('close-button')"
          ></button>
        }
      </div>

      <div class="modal-body">
        <p>Modal body text.</p>
      </div>

      <div class="modal-footer">
        <button
          type="button"
          class="btn btn-outline-primary"
          (click)="disableUserDismissal() ? undefined : dismiss('cancel')"
        >
          Cancel
        </button>
        <button type="button" class="btn btn-primary ms-auto" (click)="close('saved')">Save changes</button>
      </div>
    </ng-template>
  `
})
export class LegacyModalAutoclose {
  readonly disableUserDismissal = input(false, { transform: booleanAttribute });

  private readonly content = viewChild.required<TemplateRef<unknown>>('content');
  readonly #destroyRef = inject(DestroyRef);
  readonly #modalService = inject(NgbModal);

  constructor() {
    afterNextRender(() => {
      const modal = this.#modalService.open(this.content(), {
        ariaLabelledBy: 'legacy-modal-autoclose-title',
        backdrop: this.disableUserDismissal() ? 'static' : true,
        keyboard: !this.disableUserDismissal()
      });
      void modal.result.catch(() => undefined);
      this.#destroyRef.onDestroy(() => modal.close());
    });
  }
}
