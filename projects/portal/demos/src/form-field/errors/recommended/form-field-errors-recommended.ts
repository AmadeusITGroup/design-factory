import { Component, signal } from '@angular/core';
import { form, minLength, maxLength, pattern, required, FormRoot, FormField } from '@angular/forms/signals';
import { DfButton } from '@design-factory/angular/button';
import { DfError, DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

const initialFormData = {
  bookingReference: '',
  lastName: ''
};

@Component({
  selector: 'df-demo-form-field-errors-recommended',
  templateUrl: './form-field-errors-recommended.html',
  imports: [DfFormField, DfLabel, DfInput, DfError, DfButton, FormRoot, FormField]
})
export class DfDemoFormFieldErrorsRecommended {
  private readonly model = signal(initialFormData);

  readonly form = form(
    this.model,
    ({ bookingReference, lastName }) => {
      required(bookingReference);
      minLength(bookingReference, 6);
      maxLength(bookingReference, 6);
      pattern(bookingReference, /^[a-zA-Z0-9]+$/);
      required(lastName);
    },
    {
      submission: {
        action: (field) => {
          const { bookingReference, lastName } = field().value();
          alert(`Looking up booking ${bookingReference} for ${lastName}.`);
          return Promise.resolve();
        },
        ignoreValidators: 'none'
      }
    }
  );

  reset() {
    this.form().reset(initialFormData);
  }
}
