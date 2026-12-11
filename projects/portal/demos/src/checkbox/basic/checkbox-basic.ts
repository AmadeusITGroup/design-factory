import { Component, signal } from '@angular/core';
import { DfCheckbox } from '@design-factory/angular/checkbox';

@Component({
  selector: 'df-demo-checkbox-basic',
  template: ` <df-checkbox [(checked)]="accepted"> Accept terms and conditions </df-checkbox> `,
  imports: [DfCheckbox]
})
export class DfDemoCheckboxBasic {
  readonly accepted = signal(true);
}
