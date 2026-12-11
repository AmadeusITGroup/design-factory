import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'e2e-media-list',
  host: { class: 'm-6', style: 'display: flow-root' },
  template: `
    <ul class="list-unstyled mb-3">
      <li class="d-flex">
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
          <h3 class="mb-0">Media heading</h3>
          Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio,
          vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec
          lacinia congue felis in faucibus.
        </div>
      </li>
      <li class="d-flex my-4">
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
          <h3 class="mb-0">Media heading</h3>
          Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio,
          vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec
          lacinia congue felis in faucibus.
        </div>
      </li>
      <li class="d-flex">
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
          <h3 class="mb-0">Media heading</h3>
          Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio,
          vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec
          lacinia congue felis in faucibus.
        </div>
      </li>
    </ul>
  `,
  imports: [NgOptimizedImage]
})
export class LegacyMediaList {}
