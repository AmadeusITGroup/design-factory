import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { NgbTimepicker } from '@ng-bootstrap/ng-bootstrap/timepicker';
import { JsonPipe } from '@angular/common';
import { FieldTree } from '@angular/forms/signals';
import { compatForm } from '@angular/forms/signals/compat';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-timepicker-deprecated-validation',
  templateUrl: './timepicker-validation.html',
  imports: [NgbTimepicker, ReactiveFormsModule, JsonPipe, DfSeparator]
})
export class DfdTimepickerDeprecatedValidation {
  readonly ctrl = new FormControl<null | { hour: number; minute: number }>(null, [
    ((control: FormControl) => {
      const value = control.value;

      if (!value) {
        return null;
      }

      if (value.hour < 12) {
        return { tooEarly: true };
      }
      if (value.hour > 13) {
        return { tooLate: true };
      }

      return null;
    }) as ValidatorFn,
    Validators.required
  ]);
  private readonly model = signal(this.ctrl);
  readonly form: FieldTree<FormControl<null | { hour: number; minute: number }>> = compatForm(this.model);

  constructor() {
    this.form().markAsTouched();
  }
}
