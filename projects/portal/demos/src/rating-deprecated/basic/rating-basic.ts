import { DecimalPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';

@Component({
  selector: 'df-demo-rating-deprecated-basic',
  templateUrl: './rating-basic.html',
  imports: [NgbRating, DecimalPipe],
  styles: `
    .rating-label {
      min-width: 1.875rem;
    }
  `
})
export class NgbdRatingBasic {
  readonly currentRate = signal(4.0);

  ariaText(current: number, max: number): string {
    return `Rating: ${current} out of ${max} stars`;
  }
}
