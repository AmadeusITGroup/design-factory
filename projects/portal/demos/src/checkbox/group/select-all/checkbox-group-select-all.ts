import { Component, signal } from '@angular/core';
import { apply, form, FormField } from '@angular/forms/signals';
import {
  atLeastOneChecked,
  DfCheckbox,
  DfCheckboxGroup,
  DfCheckboxGroupParent
} from '@design-factory/angular/checkbox';
import { DfError, DfFormField, DfLabel } from '@design-factory/angular/form-field';

@Component({
  selector: 'df-demo-checkbox-group-select-all',
  templateUrl: './checkbox-group-select-all.html',
  imports: [DfCheckbox, DfCheckboxGroup, DfCheckboxGroupParent, DfError, DfFormField, DfLabel, FormField]
})
export class DfDemoCheckboxGroupSelectAll {
  protected readonly model = signal({
    channels: { option1: true, option2: false, option3: true }
  });

  readonly preferences = form(this.model, (schemaPath) => {
    apply(schemaPath.channels, atLeastOneChecked);
  });
}
