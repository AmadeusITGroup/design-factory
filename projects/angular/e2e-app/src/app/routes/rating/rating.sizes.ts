import { Component } from '@angular/core';
import { DfRating } from '@design-factory/angular/rating';

@Component({
  imports: [DfRating],
  template: `
    <div class="mb-5">
      <df-rating size="sm" [value]="1" [max]="5" showValue aria-label="small rating" />
    </div>

    <div class="mb-5">
      <df-rating [value]="2" [max]="5" showValue aria-label="default rating" />
    </div>

    <div>
      <df-rating size="lg" [value]="3" [max]="5" showValue aria-label="large rating" />
    </div>
  `
})
export class RatingSizes {}
