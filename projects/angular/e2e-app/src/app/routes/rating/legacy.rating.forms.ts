import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';

@Component({
  imports: [NgbRating, ReactiveFormsModule],
  template: `
    <form novalidate>
      <div id="rating-label" class="form-label">
        Rate us<span class="mandatory-indicator" aria-hidden="true">*</span>
      </div>
      <div class="rating-row" [class]="control.valid ? 'is-valid' : 'is-invalid'">
        <span class="h3 mb-0">{{ control.value ?? 0 }}</span>
        <ngb-rating
          [ariaValueText]="ariaText"
          [formControl]="control"
          [max]="5"
          aria-required="true"
          aria-labelledby="rating-label"
          [attr.aria-describedby]="control.valid ? 'rating-valid-message' : 'rating-error-message'"
        >
          <ng-template let-fill="fill">
            <span class="df-rating-decimal fa-light fa-star">
              <span [style.width.%]="fill" class="df-rating-decimal-half fa-solid fa-star"></span>
            </span>
          </ng-template>
        </ngb-rating>
      </div>
      <div class="valid-feedback" id="rating-valid-message">Thanks!</div>
      <div class="invalid-feedback" id="rating-error-message">Please rate us</div>
    </form>
  `,
  styles: `
    .rating-row {
      display: flex;
      align-items: center;
      gap: var(--df-spacing-2);
    }

    ngb-rating {
      margin: 0;
    }
  `
})
export class LegacyRatingForms {
  readonly control = new FormControl<number | null>(null, { validators: Validators.required });

  constructor() {
    this.control.markAsTouched();
  }

  ariaText(current: number, max: number): string {
    return `Rating: ${current} out of ${max} stars`;
  }
}
