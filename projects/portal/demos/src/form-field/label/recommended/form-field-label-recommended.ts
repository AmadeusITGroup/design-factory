import { Component } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-form-field-label-recommended',
  templateUrl: './form-field-label-recommended.html',
  imports: [DfFormField, DfLabel, DfInput]
})
export class DfDemoFormFieldLabelRecommended {}
