import { Component } from '@angular/core';

@Component({
  selector: 'app-non-standalone-rating',
  standalone: false,
  templateUrl: './non-standalone-rating.component.html'
})
export class NonStandaloneRatingComponent {
  rating = 3;
}
