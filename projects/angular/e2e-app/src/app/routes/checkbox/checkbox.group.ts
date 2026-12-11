import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors } from '@angular/forms';
import { DfCheckbox, DfCheckboxGroup, DfCheckboxGroupParent } from '@design-factory/angular/checkbox';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';

function atLeastOneChecked(control: AbstractControl): ValidationErrors | null {
  const errors = Object.values(control.value as Record<string, boolean>).some(Boolean)
    ? null
    : { atLeastOneChecked: true };

  Object.values((control as FormGroup).controls).forEach((child) => child.setErrors(errors, { emitEvent: false }));

  return errors;
}

@Component({
  imports: [
    DfCheckbox,
    DfCheckboxGroup,
    DfCheckboxGroupParent,
    DfError,
    DfFormField,
    DfHint,
    DfLabel,
    ReactiveFormsModule
  ],
  template: `
    <div id="group-component" style="max-width: 900px; padding: 8px">
      <div id="group-simple" class="mb-5">
        <form [formGroup]="simpleForm">
          <df-form-field>
            <df-label>Select your option(s)</df-label>
            <df-checkbox-group>
              <df-checkbox formControlName="option1">Option 1</df-checkbox>
              <df-checkbox formControlName="option2">Option 2</df-checkbox>
              <df-checkbox formControlName="option3">Option 3</df-checkbox>
            </df-checkbox-group>
          </df-form-field>
        </form>
      </div>

      <div id="group-validation">
        <form [formGroup]="validationForm" novalidate>
          <df-form-field>
            <df-label>Select your option(s)</df-label>
            <df-checkbox-group formGroupName="channels">
              <df-checkbox-group-parent>Options summary</df-checkbox-group-parent>
              <df-checkbox id="reactive-option-0" formControlName="option1">Option 1</df-checkbox>
              <df-checkbox id="reactive-option-1" formControlName="option2">Option 2</df-checkbox>
              <df-checkbox id="reactive-option-2" formControlName="option3">Option 3</df-checkbox>
            </df-checkbox-group>
            <df-error id="group-validation-error" on="atLeastOneChecked">Error message goes here</df-error>
            <df-hint id="group-validation-hint">Select at least 1 option. This is a help message.</df-hint>
          </df-form-field>
        </form>
      </div>
    </div>
  `
})
export class CheckboxGroupComponent {
  readonly simpleForm = new FormGroup({
    option1: new FormControl(true, { nonNullable: true }),
    option2: new FormControl(true, { nonNullable: true }),
    option3: new FormControl(true, { nonNullable: true })
  });

  readonly validationForm = new FormGroup({
    channels: new FormGroup(
      {
        option1: new FormControl(true, { nonNullable: true }),
        option2: new FormControl(false, { nonNullable: true }),
        option3: new FormControl(true, { nonNullable: true })
      },
      { validators: atLeastOneChecked }
    )
  });
}
