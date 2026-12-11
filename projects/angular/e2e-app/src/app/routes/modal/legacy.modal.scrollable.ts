import { afterNextRender, Component, DestroyRef, inject, TemplateRef, viewChild } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'app-legacy-modal-scrollable',
  styles: `
    .modal-scroll-block {
      min-block-size: 5rem;
      padding: var(--df-spacing-4);
      color: var(--df-color-neutral-soft-default-foreground);
      background-color: var(--df-color-neutral-soft-default-background);
    }

    .modal-scroll-block:first-child {
      color: var(--df-color-info-soft-default-foreground);
      background-color: var(--df-color-info-soft-default-background);
    }

    .modal-scroll-block:last-child {
      color: var(--df-color-success-soft-default-foreground);
      background-color: var(--df-color-success-soft-default-background);
    }
  `,
  template: `
    <ng-template #content let-close="close" let-dismiss="dismiss">
      <div class="modal-header">
        <h2 id="legacy-modal-scrollable-title" class="modal-title">Scrollable modal</h2>
        <button
          type="button"
          class="btn-close"
          aria-label="Close Scrollable modal"
          (click)="dismiss('close-button')"
        ></button>
      </div>

      <div id="modal-scroll-body" class="modal-body">
        <div id="modal-scroll-start" class="modal-scroll-block">Beginning of scrollable content.</div>
        <div class="modal-scroll-block">First content block.</div>
        <div class="modal-scroll-block">Second content block.</div>
        <div class="modal-scroll-block">Third content block.</div>
        <div id="modal-scroll-end" class="modal-scroll-block">End of scrollable content.</div>
      </div>

      <div id="modal-scroll-actions" class="modal-footer">
        <button type="button" class="btn btn-primary" (click)="close()">Done</button>
      </div>
    </ng-template>
  `
})
export class LegacyModalScrollable {
  private readonly content = viewChild.required<TemplateRef<unknown>>('content');
  readonly #destroyRef = inject(DestroyRef);
  readonly #modalService = inject(NgbModal);

  constructor() {
    afterNextRender(() => {
      const modal = this.#modalService.open(this.content(), {
        ariaLabelledBy: 'legacy-modal-scrollable-title',
        scrollable: true
      });
      this.#destroyRef.onDestroy(() => modal.close());
    });
  }
}
