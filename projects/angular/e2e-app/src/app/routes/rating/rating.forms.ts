import { Component, signal } from '@angular/core';
import { form, FormField, FormRoot, required } from '@angular/forms/signals';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';
import { DfRating } from '@design-factory/angular/rating';

@Component({
  imports: [DfError, DfFormField, DfHint, DfLabel, DfRating, FormField, FormRoot],
  template: `
    <form novalidate [formRoot]="ratingForm">
      <df-form-field>
        <df-label>Rate us</df-label>
        <span id="rating-description" hidden>Choose a rating from one to five stars.</span>
        <df-rating
          resettable
          showValue
          aria-describedby="rating-description"
          [ariaValueText]="ariaText"
          [formField]="ratingForm.rating"
        />
        @if (ratingForm.rating().valid()) {
          <df-hint class="rating-valid-feedback">Thanks!</df-hint>
        }
        <df-error on="required">Please rate us</df-error>
      </df-form-field>
    </form>
  `,
  styles: `
    .rating-valid-feedback {
      color: var(--df-color-success-alt-default-foreground);
    }
  `
})
export class RatingForms {
  private readonly model = signal<{ rating: number | null }>({ rating: null });
  readonly ratingForm = form(this.model, (path) => {
    required(path.rating);
  });

  constructor() {
    this.ratingForm.rating().markAsTouched();
  }

  ariaText(current: number, max: number): string {
    return `Rating: ${current} out of ${max} stars`;
  }
}
