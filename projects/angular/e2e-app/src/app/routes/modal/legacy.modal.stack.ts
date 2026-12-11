import { Component, DestroyRef, inject, TemplateRef, viewChild } from '@angular/core';
import {
  NgbDropdown,
  NgbDropdownButtonItem,
  NgbDropdownItem,
  NgbDropdownMenu,
  NgbDropdownToggle
} from '@ng-bootstrap/ng-bootstrap/dropdown';
import { NgbModal, type NgbModalRef } from '@ng-bootstrap/ng-bootstrap/modal';
import { NgbPopover } from '@ng-bootstrap/ng-bootstrap/popover';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'app-legacy-modal-stack',
  imports: [
    NgbDropdown,
    NgbDropdownButtonItem,
    NgbDropdownItem,
    NgbDropdownMenu,
    NgbDropdownToggle,
    NgbPopover,
    NgbTooltip
  ],
  template: `
    <button id="modal-stack-trigger" type="button" class="btn btn-primary" (click)="openParent()">
      Open first modal
    </button>

    <ng-template #parentContent let-close="close" let-dismiss="dismiss">
      <div class="modal-header">
        <h2 id="legacy-modal-stack-parent-title" class="modal-title">First modal</h2>
        <button
          type="button"
          class="btn-close"
          aria-label="Close First modal"
          (click)="dismiss('close-button')"
        ></button>
      </div>

      <div class="modal-body" style="min-height: 12rem;">
        <p>This modal remains open behind the second modal.</p>
      </div>

      <div class="modal-footer">
        <button type="button" class="btn btn-outline-primary" (click)="close('closed')">Close first modal</button>
        <button id="modal-stack-child-trigger" type="button" class="btn btn-primary ms-auto" (click)="openChild()">
          Open second modal
        </button>
      </div>
    </ng-template>

    <ng-template #childContent let-close="close" let-dismiss="dismiss">
      <div class="modal-header">
        <h2 id="legacy-modal-stack-child-title" class="modal-title">Second modal</h2>
        <button
          type="button"
          class="btn-close"
          aria-label="Close Second modal"
          (click)="dismiss('close-button')"
        ></button>
      </div>

      <div class="modal-body d-flex gap-2">
        <button
          id="modal-stack-tooltip-trigger"
          type="button"
          class="btn btn-outline-primary"
          ngbTooltip="Stacked modal tooltip"
        >
          Show tooltip
        </button>

        <div ngbDropdown container="body">
          <button id="modal-stack-dropdown-trigger" type="button" class="btn btn-outline-primary" ngbDropdownToggle>
            Open dropdown
          </button>
          <div ngbDropdownMenu role="listbox" aria-labelledby="modal-stack-dropdown-trigger">
            <button type="button" ngbDropdownItem role="option" aria-selected="false">First option</button>
            <button type="button" ngbDropdownItem role="option" aria-selected="false">Second option</button>
            <button type="button" ngbDropdownItem role="option" aria-selected="false">Third option</button>
            <button type="button" ngbDropdownItem role="option" aria-selected="false">Fourth option</button>
          </div>
        </div>

        <ng-template #stackedModalPopover>
          <p class="mb-0">This popover is not clipped by the modal.</p>
        </ng-template>
        <button
          type="button"
          class="btn btn-outline-primary"
          [ngbPopover]="stackedModalPopover"
          popoverTitle="Stacked modal popover"
          container="body"
          placement="bottom"
        >
          Open popover
        </button>
      </div>

      <div class="modal-footer">
        <button type="button" class="btn btn-primary ms-auto" (click)="close('back')">Back to first modal</button>
      </div>
    </ng-template>
  `
})
export class LegacyModalStack {
  private readonly parentContent = viewChild.required<TemplateRef<unknown>>('parentContent');
  private readonly childContent = viewChild.required<TemplateRef<unknown>>('childContent');
  readonly #destroyRef = inject(DestroyRef);
  readonly #modalService = inject(NgbModal);

  #parentModal?: NgbModalRef;
  #childModal?: NgbModalRef;

  constructor() {
    this.#destroyRef.onDestroy(() => {
      this.#childModal?.close();
      this.#parentModal?.close();
    });
  }

  protected openParent(): void {
    const modal = this.#modalService.open(this.parentContent(), {
      ariaLabelledBy: 'legacy-modal-stack-parent-title'
    });
    this.#parentModal = modal;
    void modal.result
      .catch(() => undefined)
      .finally(() => {
        if (this.#parentModal === modal) {
          this.#parentModal = undefined;
        }
      });
  }

  protected openChild(): void {
    const modal = this.#modalService.open(this.childContent(), {
      ariaLabelledBy: 'legacy-modal-stack-child-title',
      centered: true
    });
    this.#childModal = modal;
    void modal.result
      .catch(() => undefined)
      .finally(() => {
        if (this.#childModal === modal) {
          this.#childModal = undefined;
        }
      });
  }
}
