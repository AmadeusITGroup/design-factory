import { Component, signal } from '@angular/core';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'df-demo-rating-deprecated-events',
  templateUrl: './rating-events.html',
  imports: [NgbRating, DecimalPipe],
  styles: `
    .rating-label {
      min-width: 1.875rem;
    }
  `
})
export class NgbdRatingEvents {
  readonly currentRating = signal(2);
  readonly readonlyRating = 2;
  readonly hovered = signal(0);

  ariaText(current: number, max: number): string {
    return `Rating: ${current} out of ${max} stars`;
  }
}
