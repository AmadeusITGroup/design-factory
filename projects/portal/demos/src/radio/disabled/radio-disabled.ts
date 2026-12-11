import { Component, signal } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';

@Component({
  selector: 'df-demo-radio-disabled',
  templateUrl: './radio-disabled.html',
  imports: [DfFormField, DfLabel, DfRadioGroup, DfRadio]
})
export class DfDemoRadioDisabled {
  readonly selectedOption = signal('standard');
  readonly selectedOptionWithDisabledItem = signal('standard');
}
