import { Component } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'df-demo-form-field-label-inference',
  templateUrl: './form-field-label-inference.html',
  imports: [DfFormField, DfLabel, DfInput, ReactiveFormsModule]
})
export class DfDemoFormFieldLabelInference {
  readonly requiredFormControl = new FormControl('', [Validators.required]);
}
