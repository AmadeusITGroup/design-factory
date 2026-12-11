import { Component } from '@angular/core';

@Component({
  selector: 'app-static-card',
  template: `
    <div class="card mb-4 border-0" id="product">
      <img class="card-img-top" src="product.webp" alt="Product" />
      <div class="card-body">
        <h3 class="card-title">Product</h3>
        <p class="card-subtitle text-muted">Details</p>
        <p class="card-text">Description</p>
        <button (click)="open()">Open details</button>
      </div>
    </div>
  `
})
export class StaticCardComponent {
  open() {}
}
