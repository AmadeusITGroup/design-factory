import { Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'e2e-media-sizes',
  host: { class: 'm-6', style: 'display: flow-root' },
  template: `
    <div class="row">
      <div class="col">
        <h3>Small</h3>
        <button
          type="button"
          class="df-media-button-interactive d-flex fs-sm p-3 border-0 rounded-sm text-start"
          (click)="modalService.open(modal, { ariaLabelledBy: 'legacy-media-modal-title' })"
        >
          <div class="flex-shrink-0">
            <img
              class="me-3 rounded-sm"
              ngSrc="assets/img/components/media-object-1x1.webp"
              height="56"
              width="56"
              alt="Generic placeholder image"
            />
          </div>
          <div class="flex-grow-1">
            <time datetime="2019-08-07">7 August 2019</time>
            <h4 class="fs-4 my-2">Title</h4>
            <span>Amadeus Travel Gipfel NDC and Live Travel Space</span>
          </div>
        </button>
      </div>
      <div class="col">
        <h3>Default</h3>
        <button
          type="button"
          class="df-media-button-interactive d-flex p-3 border-0 rounded text-start"
          (click)="modalService.open(modal, { ariaLabelledBy: 'legacy-media-modal-title' })"
        >
          <div class="flex-shrink-0">
            <img
              class="me-3 rounded"
              ngSrc="assets/img/components/media-object-1x1.webp"
              height="64"
              width="64"
              alt="Generic placeholder image"
            />
          </div>
          <div class="flex-grow-1">
            <time datetime="2019-08-07">7 August 2019</time>
            <h4 class="fs-3 my-2">Title</h4>
            <span>Amadeus Travel Gipfel NDC and Live Travel Space</span>
          </div>
        </button>
      </div>
      <div class="col">
        <h3>Large</h3>
        <button
          type="button"
          class="df-media-button-interactive d-flex fs-lg p-3 border-0 rounded-lg text-start"
          (click)="modalService.open(modal, { ariaLabelledBy: 'legacy-media-modal-title' })"
        >
          <div class="flex-shrink-0">
            <img
              class="me-3 rounded-lg"
              ngSrc="assets/img/components/media-object-1x1.webp"
              height="72"
              width="72"
              alt="Generic placeholder image"
            />
          </div>
          <div class="flex-grow-1">
            <time datetime="2019-08-07">7 August 2019</time>
            <h4 class="fs-2 my-2">Title</h4>
            <span>Amadeus Travel Gipfel NDC and Live Travel Space</span>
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
export class LegacyMediaSizes {
  readonly modalService = inject(NgbModal);
}
