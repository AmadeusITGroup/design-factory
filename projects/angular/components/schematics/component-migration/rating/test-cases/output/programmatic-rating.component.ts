// TODO(df-migration rating.programmatic-api): NgbRating TypeScript references were migrated to DfRating. Migrate direct property, method, or CVA usage using the rating guide.
import { DfRating } from '@design-factory/angular/rating';
import { Component, ViewChild } from '@angular/core';

@Component({
  selector: 'app-programmatic-rating',
  template: `<!-- TODO(df-migration rating.review): This rating was migrated automatically. Verify behavior, forms integration, and visual appearance. -->
    <df-rating #rating [value]="3" max="10"></df-rating>`,
  imports: [DfRating]
})
export class ProgrammaticRatingComponent {
  @ViewChild('rating') rating!: DfRating;

  setRating() {
    this.rating.update(4);
  }

  resetPreview() {
    this.rating.reset();
  }
}
