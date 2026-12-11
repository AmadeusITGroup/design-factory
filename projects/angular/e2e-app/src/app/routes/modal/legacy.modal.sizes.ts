import { afterNextRender, Component, DestroyRef, inject, input, TemplateRef, viewChild } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

type ModalWidth = 'sm' | 'md' | 'lg' | 'xl';

const WIDTH_LABELS: Record<ModalWidth, string> = {
  sm: 'Small',
  md: 'Default',
  lg: 'Large',
  xl: 'Extra large'
};

@Component({
  selector: 'app-legacy-modal-sizes',
  template: `
    <ng-template #content let-dismiss="dismiss">
      <div class="modal-header">
        <h2 id="legacy-modal-sizes-title" class="modal-title">{{ widthLabels[width() ?? 'md'] }}</h2>
        <button
          type="button"
          class="btn-close"
          aria-label="Close Modal size"
          (click)="dismiss('close-button')"
        ></button>
      </div>
    </ng-template>
  `
})
export class LegacyModalSizes {
  readonly width = input<ModalWidth>();
  protected readonly widthLabels = WIDTH_LABELS;

  private readonly content = viewChild.required<TemplateRef<unknown>>('content');
  readonly #destroyRef = inject(DestroyRef);
  readonly #modalService = inject(NgbModal);

  constructor() {
    afterNextRender(() => {
      const width = this.width() ?? 'md';
      const modal = this.#modalService.open(this.content(), {
        ariaLabelledBy: 'legacy-modal-sizes-title',
        centered: true,
        size: width === 'md' ? undefined : width
      });
      this.#destroyRef.onDestroy(() => modal.close());
    });
  }
}
