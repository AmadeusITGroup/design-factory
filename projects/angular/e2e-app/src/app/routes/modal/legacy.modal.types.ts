import { afterNextRender, Component, DestroyRef, inject, input, TemplateRef, viewChild } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

type ModalType = 'default' | 'info' | 'warning' | 'error';

const TYPE_LABELS: Record<ModalType, string> = {
  default: 'Default',
  info: 'Info',
  warning: 'Warning',
  error: 'Error'
};

@Component({
  selector: 'app-legacy-modal-types',
  template: `
    <ng-template #content let-dismiss="dismiss">
      <div
        class="modal-header border-bottom-0 pt-6"
        [class.df-info-modal]="type() === 'info'"
        [class.df-warning-modal]="type() === 'warning'"
        [class.df-danger-modal]="type() === 'error'"
      >
        @if (type() !== 'default') {
          <span
            aria-hidden="true"
            class="alert-modal-icon me-4"
            [class.fa-info-circle]="type() === 'info'"
            [class.fa-exclamation-triangle]="type() === 'warning'"
            [class.fa-minus-circle]="type() === 'error'"
          ></span>
        }
        <h2 id="legacy-modal-types-title" class="modal-title">{{ typeLabels[type()] }} modal</h2>
        <button
          type="button"
          class="btn-close"
          aria-label="Close modal types"
          (click)="dismiss('close-button')"
        ></button>
      </div>

      <div class="modal-body">
        <p>Modal body text.</p>
      </div>
    </ng-template>
  `
})
export class LegacyModalTypes {
  readonly type = input<ModalType>('default');
  protected readonly typeLabels = TYPE_LABELS;

  private readonly content = viewChild.required<TemplateRef<unknown>>('content');
  readonly #destroyRef = inject(DestroyRef);
  readonly #modalService = inject(NgbModal);

  constructor() {
    afterNextRender(() => {
      const modal = this.#modalService.open(this.content(), {
        ariaLabelledBy: 'legacy-modal-types-title',
        role: this.type() === 'warning' ? 'alertdialog' : 'dialog'
      });
      this.#destroyRef.onDestroy(() => modal.close());
    });
  }
}
