import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { DfCheckbox, DfCheckboxGroup } from '@design-factory/angular/checkbox';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';

@Component({
  selector: 'df-demo-checkbox-group-simple',
  templateUrl: './checkbox-group-simple.html',
  imports: [DfCheckbox, DfCheckboxGroup, DfFormField, DfLabel, FormField]
})
export class DfDemoCheckboxGroupSimple {
  protected readonly model = signal({
    channels: { option1: false, option2: false, option3: false }
  });

  readonly preferences = form(this.model);
}
