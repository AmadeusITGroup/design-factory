import { Component } from '@angular/core';
import { DfRating } from '@design-factory/angular/rating';

@Component({
  imports: [DfRating],
  template: `<df-rating readonly [value]="2.5" aria-label="decimal rating" />`
})
export class RatingDecimal {}
