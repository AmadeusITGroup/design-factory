import { Component, signal } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-toggle-labeling-size',
  templateUrl: './toggle-labeling-size.html',
  imports: [DfLabel, DfToggle]
})
export class DfDemoToggleLabelingSize {
  readonly small = signal(true);
  readonly large = signal(true);
}
