import { Component } from '@angular/core';
import { DfCheckbox, DfCheckboxGroup } from '@design-factory/angular/checkbox';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';

@Component({
  selector: 'df-demo-checkbox-disabled',
  templateUrl: './checkbox-disabled.html',
  imports: [DfCheckbox, DfCheckboxGroup, DfFormField, DfLabel]
})
export class DfDemoCheckboxDisabled {}
