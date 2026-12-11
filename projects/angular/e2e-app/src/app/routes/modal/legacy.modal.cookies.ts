import { afterNextRender, Component, DestroyRef, inject, TemplateRef, viewChild } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'app-legacy-modal-cookies',
  template: `
    <ng-template #content>
      <div class="modal-header">
        <h2 id="legacy-modal-cookies-title" class="modal-title">
          <span aria-hidden="true" class="fa-light fa-cookie-bite me-3"></span>Cookies
        </h2>
      </div>
    </ng-template>
  `
})
export class LegacyModalCookies {
  private readonly content = viewChild.required<TemplateRef<unknown>>('content');
  readonly #destroyRef = inject(DestroyRef);
  readonly #modalService = inject(NgbModal);

  constructor() {
    afterNextRender(() => {
      const modal = this.#modalService.open(this.content(), {
        ariaLabelledBy: 'legacy-modal-cookies-title'
      });
      this.#destroyRef.onDestroy(() => modal.close());
    });
  }
}
