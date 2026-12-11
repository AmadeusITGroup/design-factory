import { Component } from '@angular/core';
import { DfRating } from '@design-factory/angular/rating';

@Component({
  imports: [DfRating],
  // Match the space created by the legacy rating's margin without changing the Angular component's dimensions.
  styles: `
    :host {
      display: block;
      padding: var(--df-spacing-2) var(--df-spacing-3);
    }
  `,
  template: `<df-rating [value]="3" [max]="5" resettable />`
})
export class RatingBasic {}
