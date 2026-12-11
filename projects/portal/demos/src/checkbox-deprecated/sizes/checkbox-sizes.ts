import { Component, signal } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';

@Component({
  selector: 'df-demo-checkbox-deprecated-sizes',
  templateUrl: './checkbox-sizes.html',
  imports: [DfButton]
})
export class NgbdCheckboxSizes {
  readonly inder = signal(true);
  readonly inder2 = signal(true);
  readonly inder3 = signal(true);
  readonly inder4 = signal(true);
}
