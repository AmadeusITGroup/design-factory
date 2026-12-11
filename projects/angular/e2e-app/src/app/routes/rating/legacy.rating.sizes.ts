import { Component } from '@angular/core';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';

@Component({
  imports: [NgbRating],
  template: `
    <div class="rating-row rating-row-sm fs-sm mb-5">
      <span class="rating-value">1</span>
      <ngb-rating [rate]="1" [max]="5" aria-label="small rating">
        <ng-template let-fill="fill">
          <span class="df-rating-decimal fa-light fa-star">
            <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
          </span>
        </ng-template>
      </ngb-rating>
    </div>

    <div class="rating-row rating-row-md mb-5">
      <span class="rating-value">2</span>
      <ngb-rating [rate]="2" [max]="5" aria-label="default rating">
        <ng-template let-fill="fill">
          <span class="df-rating-decimal fa-light fa-star">
            <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
          </span>
        </ng-template>
      </ngb-rating>
    </div>

    <div class="rating-row rating-row-lg fs-lg">
      <span class="rating-value">3</span>
      <ngb-rating [rate]="3" [max]="5" aria-label="large rating">
        <ng-template let-fill="fill">
          <span class="df-rating-decimal fa-light fa-star">
            <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
          </span>
        </ng-template>
      </ngb-rating>
    </div>
  `,
  styles: `
    .rating-row {
      display: flex;
      align-items: center;
      gap: var(--df-spacing-2);
    }

    .rating-value {
      font-weight: var(--df-typo-weight-medium);
      line-height: 1.3;
    }

    .rating-row-sm .rating-value {
      font-size: var(--df-typo-sizing-large);
    }

    .rating-row-md .rating-value {
      font-size: var(--df-typo-sizing-2xlarge);
    }

    .rating-row-lg .rating-value {
      font-size: var(--df-typo-sizing-3xlarge);
    }

    ngb-rating {
      margin: 0;
    }
  `
})
export class LegacyRatingSizes {}
