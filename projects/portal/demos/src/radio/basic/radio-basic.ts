import { Component, signal } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';

@Component({
  selector: 'df-demo-radio-basic',
  templateUrl: './radio-basic.html',
  imports: [DfFormField, DfLabel, DfRadioGroup, DfRadio]
})
export class DfDemoRadioBasic {
  readonly selectedOption = signal('standard');
}
