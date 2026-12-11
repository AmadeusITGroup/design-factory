import { Component } from '@angular/core';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';

@Component({
  imports: [NgbRating],
  template: `
    <ngb-rating [rate]="3" [max]="5" [resettable]="true">
      <ng-template let-fill="fill">
        <span class="df-rating-decimal fa-light fa-star">
          <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
        </span>
      </ng-template>
    </ngb-rating>
  `,
  styles: ``
})
export class LegacyRatingBasic {}
