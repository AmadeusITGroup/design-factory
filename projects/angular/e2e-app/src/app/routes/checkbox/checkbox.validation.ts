import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { DfCheckbox } from '@design-factory/angular/checkbox';
import { DfError, DfFormField } from '@design-factory/angular/form-field';

@Component({
  imports: [DfCheckbox, DfError, DfFormField, ReactiveFormsModule],
  template: `
    <div id="validation" style="width: fit-content; padding: 5px">
      <df-form-field>
        <df-checkbox [formControl]="accepted" required>Checkbox with error helptext</df-checkbox>
        <df-error on="required">Error message goes here</df-error>
      </df-form-field>
    </div>
  `
})
export class CheckboxValidation {
  readonly accepted = new FormControl(false, { nonNullable: true, validators: Validators.requiredTrue });

  constructor() {
    this.accepted.markAsTouched();
  }
}
