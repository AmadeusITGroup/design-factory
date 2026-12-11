import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-checkbox-deprecated-basic',
  templateUrl: './checkbox-basic.html',
  imports: [DfButton, DfSeparator]
})
export class NgbdCheckboxBasic {
  readonly inder = signal(true);
  readonly inder2 = signal(true);
}
