import { Component } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfRating } from '@design-factory/angular/rating';

@Component({
  selector: 'df-demo-rating-sizes',
  templateUrl: './rating-sizes.html',
  imports: [DfLabel, DfRating]
})
export class DfDemoRatingSizes {}
