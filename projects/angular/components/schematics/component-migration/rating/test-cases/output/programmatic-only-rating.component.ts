// TODO(df-migration rating.programmatic-api): NgbRating TypeScript references were migrated to DfRating. Migrate direct property, method, or CVA usage using the rating guide.
import { DfRating } from '@design-factory/angular/rating';
import { Component, contentChild } from '@angular/core';

@Component({
  selector: 'app-programmatic-only-rating',
  template: `<ng-content />`
})
export class ProgrammaticOnlyRatingComponent {
  readonly rating = contentChild(DfRating);
}
