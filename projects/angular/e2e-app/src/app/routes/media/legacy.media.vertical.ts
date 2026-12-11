import { Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';

@Component({
  selector: 'e2e-media-vertical',
  host: { class: 'm-6', style: 'display: flow-root' },
  template: `
    <div class="row">
      <div class="col">
        <h3>Small</h3>
        <button
          (click)="modalService.open(modal, { ariaLabelledBy: 'legacy-media-modal-title' })"
          class="df-media-button-interactive fs-sm p-3 w-75 border-0 rounded-sm text-start"
          type="button"
        >
          <figure class="position-relative ratio-16x9 ratio">
            <img
              alt="Generic placeholder image"
              class="rounded-sm"
              fill
              ngSrc="assets/img/components/media-object-16x9.webp"
            />
          </figure>
          <div class="px-0">
            <time datetime="2019-08-07">7 August 2019</time>
            <h4 class="fs-4 my-2">Title</h4>
            <p class="m-0">Amadeus Travel Gipfel NDC and Live Travel Space</p>
          </div>
        </button>
      </div>
      <div class="col">
        <h3>Default</h3>
        <button
          (click)="modalService.open(modal, { ariaLabelledBy: 'legacy-media-modal-title' })"
          class="df-media-button-interactive p-3 w-75 border-0 rounded text-start"
          type="button"
        >
          <figure class="position-relative ratio-16x9 ratio">
            <img
              alt="Generic placeholder image"
              class="rounded"
              fill
              ngSrc="assets/img/components/media-object-16x9.webp"
            />
          </figure>
          <div class="px-0">
            <time datetime="2019-08-07">7 August 2019</time>
            <h4 class="fs-3 my-2">Title</h4>
            <p class="m-0">Amadeus Travel Gipfel NDC and Live Travel Space</p>
          </div>
        </button>
      </div>
      <div class="col">
        <h3>Large</h3>
        <button
          (click)="modalService.open(modal, { ariaLabelledBy: 'legacy-media-modal-title' })"
          class="df-media-button-interactive fs-lg p-3 w-75 border-0 rounded-lg text-start"
          type="button"
        >
          <figure class="position-relative ratio-16x9 ratio">
            <img
              alt="Generic placeholder image"
              class="rounded-lg"
              fill
              ngSrc="assets/img/components/media-object-16x9.webp"
            />
          </figure>
          <div class="df-font-lg px-0">
            <time datetime="2019-08-07">7 August 2019</time>
            <h4 class="fs-2 my-2">Title</h4>
            <p class="m-0">Amadeus Travel Gipfel NDC and Live Travel Space</p>
          </div>
        </button>
      </div>
    </div>
    <div class="fst-italic">The width of the media object shall match the width of the image.</div>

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
export class LegacyMediaVertical {
  readonly modalService = inject(NgbModal);
}
