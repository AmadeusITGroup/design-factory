import { Component } from '@angular/core';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';

@Component({
  imports: [NgbRating],
  template: `
    <div id="compact-filled" class="compact-group mb-5" role="group" aria-label="filled compact ratings">
      <div class="rating-row rating-row-sm fs-sm mb-5">
        <ngb-rating
          [attr.tabindex]="-1"
          [ariaValueText]="filledAriaText"
          [max]="1"
          [rate]="1"
          [readonly]="true"
          aria-label="small filled compact rating"
        >
          <ng-template let-fill="fill">
            <span class="df-rating-decimal df-rating-tiny fa-light fa-star">
              <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
            </span>
          </ng-template>
        </ngb-rating>
        <span class="rating-value">3.5</span>
      </div>

      <div class="rating-row rating-row-md mb-5">
        <ngb-rating
          [attr.tabindex]="-1"
          [ariaValueText]="filledAriaText"
          [max]="1"
          [rate]="1"
          [readonly]="true"
          aria-label="default filled compact rating"
        >
          <ng-template let-fill="fill">
            <span class="df-rating-decimal df-rating-tiny fa-light fa-star">
              <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
            </span>
          </ng-template>
        </ngb-rating>
        <span class="rating-value">3.5</span>
      </div>

      <div class="rating-row rating-row-lg fs-lg">
        <ngb-rating
          [attr.tabindex]="-1"
          [ariaValueText]="filledAriaText"
          [max]="1"
          [rate]="1"
          [readonly]="true"
          aria-label="large filled compact rating"
        >
          <ng-template let-fill="fill">
            <span class="df-rating-decimal df-rating-tiny fa-light fa-star">
              <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
            </span>
          </ng-template>
        </ngb-rating>
        <span class="rating-value">3.5</span>
      </div>
    </div>

    <div id="compact-empty" class="compact-group" role="group" aria-label="empty compact ratings">
      <div class="rating-row rating-row-sm fs-sm mb-5">
        <ngb-rating
          [attr.tabindex]="-1"
          [ariaValueText]="emptyAriaText"
          [max]="1"
          [rate]="0"
          [readonly]="true"
          aria-label="small empty compact rating"
        >
          <ng-template let-fill="fill">
            <span class="df-rating-decimal df-rating-tiny fa-light fa-star">
              <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
            </span>
          </ng-template>
        </ngb-rating>
        <span class="rating-value">0</span>
      </div>

      <div class="rating-row rating-row-md mb-5">
        <ngb-rating
          [attr.tabindex]="-1"
          [ariaValueText]="emptyAriaText"
          [max]="1"
          [rate]="0"
          [readonly]="true"
          aria-label="default empty compact rating"
        >
          <ng-template let-fill="fill">
            <span class="df-rating-decimal df-rating-tiny fa-light fa-star">
              <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
            </span>
          </ng-template>
        </ngb-rating>
        <span class="rating-value">0</span>
      </div>

      <div class="rating-row rating-row-lg fs-lg">
        <ngb-rating
          [attr.tabindex]="-1"
          [ariaValueText]="emptyAriaText"
          [max]="1"
          [rate]="0"
          [readonly]="true"
          aria-label="large empty compact rating"
        >
          <ng-template let-fill="fill">
            <span class="df-rating-decimal df-rating-tiny fa-light fa-star">
              <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
            </span>
          </ng-template>
        </ngb-rating>
        <span class="rating-value">0</span>
      </div>
    </div>
  `,
  styles: `
    .rating-row {
      display: flex;
      align-items: center;
      gap: var(--df-spacing-2);
      color: var(--df-color-neutral-alt-default-foreground);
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
export class LegacyRatingCompact {
  filledAriaText(): string {
    return 'Rating: 3.5 out of 5 stars';
  }

  emptyAriaText(): string {
    return 'Rating: 0 out of 5 stars';
  }
}
