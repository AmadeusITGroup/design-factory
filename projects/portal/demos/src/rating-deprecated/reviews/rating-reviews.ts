import { Component, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';

@Component({
  selector: 'df-demo-rating-deprecated-review',
  templateUrl: './rating-reviews.html',
  imports: [NgbRating, DecimalPipe],
  styles: `
    .rating-label {
      min-width: 1.875rem;
    }
  `
})
export class NgbdRatingReview {
  readonly currentRate = signal(0);
  readonly count = signal(0);

  review() {
    this.count.update((c) => c + 1);
  }

  ariaText(current: number, max: number): string {
    return `Rating: ${current} out of ${max} stars`;
  }
}
