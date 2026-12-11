import { Component, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';
import { DfAlert } from '@design-factory/angular/alert';

@Component({
  selector: 'df-demo-rating-deprecated-sizes',
  templateUrl: './rating-sizes.html',
  imports: [NgbRating, DecimalPipe, DfAlert],
  styles: `
    .rating-label {
      min-width: 1.6em;
    }
  `
})
export class NgbdRatingSizes {
  readonly currentRate = signal(0);
  readonly currentRateSmall = signal(0);
  readonly currentRateLarge = signal(0);

  ariaText(current: number, max: number): string {
    return `Rating: ${current} out of ${max} stars`;
  }
}
