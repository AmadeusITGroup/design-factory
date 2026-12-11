import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { NgbTimepicker } from '@ng-bootstrap/ng-bootstrap/timepicker';
import { FieldTree } from '@angular/forms/signals';
import { compatForm } from '@angular/forms/signals/compat';

@Component({
  selector: 'e2e-timepicker-validation',
  host: { class: 'd-block p-6' },
  template: `
    <p>Illustrates custom validation, you have to select time between 12:00 and 13:59</p>

    <div class="d-inline-block" data-testid="timepicker-validation">
      <ngb-timepicker
        [formControl]="ctrl"
        role="group"
        [attr.aria-describedby]="
          form()
            .errors()
            .map((error) => 'time-error-' + error.kind)
            .join(' ') || null
        "
      />
      @if (ctrl.hasError('required')) {
        <div role="status" id="time-error-required" class="invalid-feedback">Select some time during lunchtime</div>
      }
      @if (ctrl.hasError('tooLate')) {
        <div role="status" id="time-error-tooLate" class="invalid-feedback">Oh no, it's way too late</div>
      }
      @if (ctrl.hasError('tooEarly')) {
        <div role="status" id="time-error-tooEarly" class="invalid-feedback">It's a bit too early</div>
      }
    </div>
  `,
  imports: [NgbTimepicker, ReactiveFormsModule]
})
export class LegacyTimepickerValidation {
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
