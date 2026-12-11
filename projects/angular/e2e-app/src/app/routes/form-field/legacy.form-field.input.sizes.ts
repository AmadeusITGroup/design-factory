import { Component, inject, OnInit } from '@angular/core';
import { ReactiveFormsModule, Validators, NonNullableFormBuilder } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  template: `
    <div class="d-flex flex-column gap-5 p-3">
      @let textField = form.controls.textField;
      <form class="form form-sm" [formGroup]="form" autocomplete="off">
        <label for="inputField" class="form-label"
          >Mandatory field<span class="mandatory-indicator" aria-hidden="true">*</span></label
        >
        <input
          class="form-control"
          type="text"
          id="inputField"
          aria-describedby="pattern-error mandatoryNotice otherNotice"
          formControlName="textField"
          aria-required="true"
          [attr.aria-invalid]="textField.invalid && textField.touched"
        />
        @if (textField.hasError('pattern') && textField.touched) {
          <div id="pattern-error" class="invalid-feedback">Field must contain only alphanumeric characters.</div>
        }
        <div id="mandatoryNotice" class="form-text text-muted">Please fill out, must be 8-20 characters long.</div>
        <div id="otherNotice" class="form-text text-muted mt-0">This is required to process your request.</div>
      </form>
      <form class="form" [formGroup]="form" autocomplete="off">
        <label for="inputField" class="form-label"
          >Mandatory field<span class="mandatory-indicator" aria-hidden="true">*</span></label
        >
        <input
          class="form-control"
          type="text"
          id="inputField"
          aria-describedby="pattern-error mandatoryNotice otherNotice"
          formControlName="textField"
          aria-required="true"
          [attr.aria-invalid]="textField.invalid && textField.touched"
        />
        @if (textField.hasError('pattern') && textField.touched) {
          <div id="pattern-error" class="invalid-feedback">Field must contain only alphanumeric characters.</div>
        }
        <div id="mandatoryNotice" class="form-text text-muted">Please fill out, must be 8-20 characters long.</div>
        <div id="otherNotice" class="form-text text-muted mt-0">This is required to process your request.</div>
      </form>
      <form class="form form-lg" [formGroup]="form" autocomplete="off">
        <label for="inputField" class="form-label"
          >Mandatory field<span class="mandatory-indicator" aria-hidden="true">*</span></label
        >
        <input
          class="form-control"
          type="text"
          id="inputField"
          aria-describedby="pattern-error mandatoryNotice otherNotice"
          formControlName="textField"
          aria-required="true"
          [attr.aria-invalid]="textField.invalid && textField.touched"
        />
        @if (textField.hasError('pattern') && textField.touched) {
          <div id="pattern-error" class="invalid-feedback">Field must contain only alphanumeric characters.</div>
        }
        <div id="mandatoryNotice" class="form-text text-muted">Please fill out, must be 8-20 characters long.</div>
        <div id="otherNotice" class="form-text text-muted mt-0">This is required to process your request.</div>
      </form>
    </div>
  `
})
export class LegacyFormFieldInputSizes implements OnInit {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  readonly form = this.formBuilder.group({
    textField: this.formBuilder.control('testa/a', [Validators.pattern(/^[a-zA-Z0-9]+$/), Validators.required])
  });

  ngOnInit() {
    this.form.markAllAsTouched(); // Mark all fields as touched to show validation errors on load for testing purposes
  }
}
