import { Component } from '@angular/core';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';

@Component({
  imports: [NgbRating],
  template: `
    <div class="rating-row mb-3">
      <span class="h3 mb-0">2</span>
      <ngb-rating [rate]="2" [max]="5" aria-label="default rating">
        <ng-template let-fill="fill">
          <span class="df-rating-decimal fa-light fa-star">
            <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
          </span>
        </ng-template>
      </ngb-rating>
    </div>

    <div class="rating-row mb-3">
      <span class="h3 mb-0">2</span>
      <ngb-rating [attr.tabindex]="-1" [max]="5" [rate]="2" [readonly]="true" aria-label="readonly rating">
        <ng-template let-fill="fill">
          <span class="df-rating-decimal fa-light fa-star">
            <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
          </span>
        </ng-template>
      </ngb-rating>
    </div>

    <div class="rating-row rating-row-disabled">
      <span class="h3 mb-0">2</span>
      <ngb-rating [max]="5" [rate]="2" [disabled]="true" aria-label="disabled rating">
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

    .rating-row-disabled {
      color: var(--df-color-disabled-main-foreground);
    }

    ngb-rating {
      margin: 0;
    }
  `
})
export class LegacyRatingStates {}
