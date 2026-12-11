import { Component } from '@angular/core';
import { DfRating } from '@design-factory/angular/rating';

@Component({
  imports: [DfRating],
  template: `
    <div class="mb-3">
      <df-rating [value]="2" [max]="5" showValue aria-label="default rating" />
    </div>

    <div class="mb-3">
      <df-rating [value]="2" [max]="5" showValue [readonly]="true" aria-label="readonly rating" />
    </div>

    <div>
      <df-rating [value]="2" [max]="5" showValue [disabled]="true" aria-label="disabled rating" />
    </div>
  `
})
export class RatingStates {}
