import { Component, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';
import { DfRating } from '@design-factory/angular/rating';

@Component({
  selector: 'df-demo-rating-signal-forms',
  templateUrl: './rating-signal-forms.html',
  imports: [DfError, DfFormField, DfHint, DfLabel, DfRating, FormField]
})
export class DfDemoRatingSignalForms {
  private readonly model = signal<{ rating: number | null }>({ rating: null });

  readonly ratingForm = form(this.model, (path) => {
    required(path.rating);
  });
}
