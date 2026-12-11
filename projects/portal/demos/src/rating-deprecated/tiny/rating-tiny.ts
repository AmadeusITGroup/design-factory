import { Component } from '@angular/core';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';

@Component({
  selector: 'df-demo-rating-deprecated-tiny',
  templateUrl: './rating-tiny.html',
  imports: [NgbRating]
})
export class NgbdRatingTiny {
  readonly currentRate = 2.0;
  readonly max = 5;

  ariaText(current: number, max: number): string {
    return `Rating: ${current} out of ${max} star`;
  }
}
