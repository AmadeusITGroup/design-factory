import { Component } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfRating } from '@design-factory/angular/rating';

@Component({
  imports: [DfLabel, DfRating],
  template: `
    <df-label id="small-rating-label" [for]="smallRating">Small</df-label>
    <df-rating #smallRating size="sm" [value]="3" />

    <df-label id="medium-rating-label" [for]="mediumRating">Medium</df-label>
    <df-rating #mediumRating size="md" [value]="3" />

    <df-label id="large-rating-label" [for]="largeRating">Large</df-label>
    <df-rating #largeRating size="lg" [value]="3" />
  `
})
export class RatingLabel {}
