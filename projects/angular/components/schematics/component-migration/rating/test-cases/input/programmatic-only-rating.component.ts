import { Component, contentChild } from '@angular/core';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';

@Component({
  selector: 'app-programmatic-only-rating',
  template: `<ng-content />`
})
export class ProgrammaticOnlyRatingComponent {
  readonly rating = contentChild(NgbRating);
}
