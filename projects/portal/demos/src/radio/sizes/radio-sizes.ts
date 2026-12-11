import { Component, signal } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';

@Component({
  selector: 'df-demo-radio-sizes',
  templateUrl: './radio-sizes.html',
  imports: [DfFormField, DfLabel, DfRadioGroup, DfRadio]
})
export class DfDemoRadioSizes {
  readonly smallSelection = signal('option1');
  readonly mediumSelection = signal('option1');
  readonly largeSelection = signal('option1');
}
