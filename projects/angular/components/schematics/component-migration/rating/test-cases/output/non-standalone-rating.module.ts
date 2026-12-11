import { DfRating } from '@design-factory/angular/rating';
import { NgModule } from '@angular/core';
import { NonStandaloneRatingComponent } from './non-standalone-rating.component';

@NgModule({
  declarations: [NonStandaloneRatingComponent],
  imports: [DfRating],
  exports: [NonStandaloneRatingComponent]
})
export class NonStandaloneRatingModule {}
