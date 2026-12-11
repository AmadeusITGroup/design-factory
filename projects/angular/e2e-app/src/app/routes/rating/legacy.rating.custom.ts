import { Component } from '@angular/core';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';

@Component({
  imports: [NgbRating],
  template: `
    <ngb-rating [rate]="3" [max]="5">
      <ng-template let-fill="fill">
        <span class="df-rating-decimal fa-light fa-heart">
          <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-heart"></span>
        </span>
      </ng-template>
    </ngb-rating>
  `,
  styles: `
    ngb-rating {
      --df-box-shadow-color: var(--df-color-chromatic2-alt-default-border);
      color: var(--df-color-chromatic2-alt-default-foreground);
      background-color: var(--df-color-chromatic2-alt-default-background);
    }

    ngb-rating:not([aria-disabled='true']):not([aria-readonly='true']):hover {
      color: var(--df-color-chromatic2-alt-hovered-foreground);
      --df-box-shadow-color: var(--df-color-chromatic2-alt-hovered-border);
    }

    ngb-rating:not([aria-disabled='true']):not([aria-readonly='true']):active {
      color: var(--df-color-chromatic2-alt-pressed-foreground);
      --df-box-shadow-color: var(--df-color-chromatic2-alt-pressed-border);
    }
  `
})
export class LegacyRatingCustom {}
