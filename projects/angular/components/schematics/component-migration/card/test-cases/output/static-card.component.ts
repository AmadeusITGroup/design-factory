import { DfCard, DfCardBody, DfCardHeader, DfCardMedia, DfCardSubtitle } from '@design-factory/angular/card';
import { Component } from '@angular/core';

@Component({
  selector: 'app-static-card',
  template: `
    <!-- TODO(df-migration card.review): This Card subtree was migrated automatically. Verify layout, custom CSS dependencies and accessible names. -->
    <df-card class="mb-4" id="product" borderless>
      <img src="product.webp" alt="Product" dfCardMedia />
      <df-card-header><h3>Product</h3>
        <df-card-subtitle><p class="text-muted">Details</p></df-card-subtitle></df-card-header>
      <df-card-body>
        <p>Description</p>
        <button (click)="open()">Open details</button>
      </df-card-body>
    </df-card>
  `,
  imports: [DfCard, DfCardBody, DfCardHeader, DfCardMedia, DfCardSubtitle]
})
export class StaticCardComponent {
  open() {}
}
