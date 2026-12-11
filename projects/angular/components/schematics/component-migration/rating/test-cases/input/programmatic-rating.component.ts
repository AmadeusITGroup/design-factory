import { Component, ViewChild } from '@angular/core';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-programmatic-rating',
  template: `<ngb-rating #rating [rate]="3"></ngb-rating>`,
  imports: [NgbRating]
})
export class ProgrammaticRatingComponent {
  @ViewChild('rating') rating!: NgbRating;

  setRating() {
    this.rating.update(4);
  }

  resetPreview() {
    this.rating.reset();
  }
}
