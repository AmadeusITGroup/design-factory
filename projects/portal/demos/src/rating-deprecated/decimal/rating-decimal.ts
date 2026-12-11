import { Component, signal } from '@angular/core';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-rating-deprecated-decimal',
  templateUrl: './rating-decimal.html',
  imports: [NgbRating, DfButton, DfSeparator]
})
export class NgbdRatingDecimal {
  readonly currentRate = signal(3.65);

  ariaText(current: number, max: number): string {
    return `Rating: ${current} out of ${max} stars`;
  }
}
