import { Component, signal } from '@angular/core';
import {
  apply,
  schema,
  form,
  minLength,
  required,
  maxLength,
  pattern,
  FormRoot,
  FormField
} from '@angular/forms/signals';
import { DfButton } from '@design-factory/angular/button';
import { DfError, DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

const nameSchema = schema<string>((name) => {
  required(name);
  minLength(name, 2);
  maxLength(name, 20);
  pattern(name, /^[a-zA-Z]+$/);
});

type FormData = {
  lastName: string;
  firstName: string;
};

const initialFormData: FormData = {
  lastName: '',
  firstName: ''
};

@Component({
  selector: 'df-demo-form-field-errors-recommended',
  templateUrl: './form-field-errors-recommended.html',
  imports: [DfFormField, DfLabel, DfInput, DfError, DfButton, FormRoot, FormField]
})
export class DfDemoFormFieldErrorsRecommended {
  private readonly model = signal<FormData>(initialFormData);

  readonly form = form(
    this.model,
    (schemaPath) => {
      apply(schemaPath.lastName, nameSchema);
      apply(schemaPath.firstName, nameSchema);
    },
    {
      submission: {
        action: async (field) => {
          alert(`Form Submitted: ${field().value().lastName} ${field().value().firstName}`);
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
