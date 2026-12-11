import { NgModule } from '@angular/core';
import { NgbRatingModule } from '@ng-bootstrap/ng-bootstrap/rating';
import { NonStandaloneRatingComponent } from './non-standalone-rating.component';

@NgModule({
  declarations: [NonStandaloneRatingComponent],
  imports: [NgbRatingModule],
  exports: [NonStandaloneRatingComponent]
})
export class NonStandaloneRatingModule {}
