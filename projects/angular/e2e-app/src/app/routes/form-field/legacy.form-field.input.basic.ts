import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, Validators, NonNullableFormBuilder } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  template: `
    <form class="form p-3 d-flex flex-column gap-5" [formGroup]="form" (ngSubmit)="onSubmit()" autocomplete="off">
      <div>
        @let textField = form.controls.textField;
        <label for="inputField" class="form-label"
          >Mandatory field<span class="mandatory-indicator" aria-hidden="true">*</span></label
        >
        <input
          class="form-control"
          type="text"
          id="inputField"
          aria-describedby="required-error length-error pattern-error mandatoryNotice otherNotice"
          formControlName="textField"
          aria-required="true"
          [attr.aria-invalid]="textField.invalid && textField.touched"
        />
        @if (textField.hasError('required') && textField.touched) {
          <div id="required-error" class="invalid-feedback">Please provide the field.</div>
        }
        @if (
          (textField.hasError('minlength') && textField.touched) ||
          (textField.hasError('maxlength') && textField.touched)
        ) {
          <div id="length-error" class="invalid-feedback">Field must be between 8 and 20 characters long.</div>
        }
        @if (textField.hasError('pattern') && textField.touched) {
          <div id="pattern-error" class="invalid-feedback">Field must contain only alphanumeric characters.</div>
        }
        <div id="mandatoryNotice" class="form-text text-muted">Please fill out, must be 8-20 characters long.</div>
        <div id="otherNotice" class="form-text text-muted mt-0">This is required to process your request.</div>
      </div>
      <div><button class="btn btn-primary" type="submit">Submit</button></div>
    </form>
  `
})
export class LegacyFormFieldInputBasic {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  readonly form = this.formBuilder.group({
    textField: this.formBuilder.control('', [
      Validators.required,
      Validators.minLength(8),
      Validators.maxLength(20),
      Validators.pattern(/^[a-zA-Z0-9]+$/)
    ])
  });

  onSubmit() {
    if (this.form.valid) {
      console.log('Form Submitted', this.form.value);
    } else {
      this.form.markAllAsTouched();
    }
  }
}
