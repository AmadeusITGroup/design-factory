import { Component, signal } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfRating } from '@design-factory/angular/rating';

@Component({
  selector: 'df-demo-rating-basic',
  templateUrl: './rating-basic.html',
  imports: [DfLabel, DfRating]
})
export class DfDemoRatingBasic {
  readonly rating = signal<number | null>(3);
  readonly resettableRating = signal<number | null>(3);
}
