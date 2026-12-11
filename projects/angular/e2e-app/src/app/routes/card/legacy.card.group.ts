import { Component } from '@angular/core';

@Component({
  template: `
    <div id="card-group" class="p-3" style="max-width: 800px">
      <div class="card-group">
        @for (text of texts; track $index) {
          <div class="card">
            <img class="card-img-top" [src]="image" alt="" />
            <div class="card-body">
              <h3 class="card-title">Card title</h3>
              <p class="card-text">{{ text }}</p>
              <p class="card-text"><small class="text-muted">Last updated 3 mins ago</small></p>
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class LegacyCardGroup {
  // Inline placeholder with the same size and color as the portal demo image, so no asset has to be served.
  readonly image =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='329' height='180'%3E%3Crect width='100%25' height='100%25' fill='%23666'/%3E%3C/svg%3E";

  readonly texts = [
    'This is a wider card with supporting text below as a natural lead-in to additional content.',
    'This card has supporting text below.',
    'This is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show that equal height action.'
  ];
}
