import { Component, DestroyRef, inject, TemplateRef } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'app-legacy-modal-scroll-lock',
  styles: `
    :host {
      display: block;
      min-block-size: 1000px;
    }
  `,
  template: `
    <button type="button" class="btn btn-primary" (click)="open(content)">Open modal</button>

    <ng-template #content let-dismiss="dismiss">
      <div class="modal-header">
        <h2 id="legacy-modal-scroll-lock-title" class="modal-title">Scroll lock modal</h2>
        <button
          type="button"
          class="btn-close"
          aria-label="Close Scroll lock modal"
          (click)="dismiss('close-button')"
        ></button>
      </div>

      <div class="modal-body">
        <p>Short modal content.</p>
      </div>
    </ng-template>
  `
})
export class LegacyModalScrollLock {
  readonly #destroyRef = inject(DestroyRef);
  readonly #modalService = inject(NgbModal);

  protected open(content: TemplateRef<unknown>): void {
    const modal = this.#modalService.open(content, {
      ariaLabelledBy: 'legacy-modal-scroll-lock-title'
    });
    void modal.result.catch(() => undefined);
    this.#destroyRef.onDestroy(() => modal.close());
  }
}
