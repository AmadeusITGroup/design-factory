import { Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'e2e-media-interactive',
  host: { class: 'm-6', style: 'display: flow-root' },
  template: `
    <div class="row">
      <div class="col">
        <button
          type="button"
          class="df-media-button-interactive d-flex p-3 border-0 rounded text-start w-100"
          (click)="modalService.open(modal, { ariaLabelledBy: 'legacy-media-modal-title' })"
        >
          <div class="flex-shrink-0">
            <img
              class="rounded me-3"
              ngSrc="assets/img/components/media-object-1x1.webp"
              height="64"
              width="64"
              alt="Generic placeholder image"
            />
          </div>
          <div class="flex-grow-1">
            <time datetime="2024-08-07">7 August 2024</time>
            <h3 class="fs-3 my-2">Media heading</h3>
            <span>Example link</span>
          </div>
        </button>
      </div>
      <div class="col">
        <button
          type="button"
          class="df-media-button-interactive d-flex p-3 border-0 rounded text-start w-100"
          (click)="modalService.open(modal, { ariaLabelledBy: 'legacy-media-modal-title' })"
        >
          <div class="flex-shrink-0">
            <img
              class="rounded me-3"
              ngSrc="assets/img/components/media-object-1x1.webp"
              height="64"
              width="64"
              alt="Generic placeholder image"
            />
          </div>
          <div class="flex-grow-1">
            <time datetime="2024-08-07">7 August 2024</time>
            <h3 class="fs-3 my-2">Media heading</h3>
            <span>Example link</span>
          </div>
        </button>
      </div>
      <div class="col">
        <button
          type="button"
          class="df-media-button-interactive d-flex p-3 border-0 rounded text-start w-100"
          (click)="modalService.open(modal, { ariaLabelledBy: 'legacy-media-modal-title' })"
        >
          <div class="flex-shrink-0">
            <img
              class="rounded me-3"
              ngSrc="assets/img/components/media-object-1x1.webp"
              height="64"
              width="64"
              alt="Generic placeholder image"
            />
          </div>
          <div class="flex-grow-1">
            <time datetime="2024-08-07">7 August 2024</time>
            <h3 class="fs-3 my-2">Media heading</h3>
            <span>Example link</span>
          </div>
        </button>
      </div>
    </div>

    <ng-template #modal let-dismiss="dismiss">
      <div class="modal-header">
        <h2 class="modal-title" id="legacy-media-modal-title">Temporary modal</h2>
        <button type="button" class="btn-close" aria-label="Close modal" (click)="dismiss()"></button>
      </div>
      <div class="modal-body">
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusantium adipisci aliquam aspernatur consectetur
          consequuntur cupiditate facilis minima molestias officia placeat porro qui, quos recusandae repellat sed sequi
          soluta tempore tenetur vero voluptatum! Aut corporis ipsum neque qui rerum sint, sunt voluptates. Earum eum
          expedita maxime natus placeat saepe soluta, tempore!
        </p>
      </div>
    </ng-template>
  `,
  imports: [NgOptimizedImage]
})
export class LegacyMediaInteractive {
  readonly modalService = inject(NgbModal);
}
