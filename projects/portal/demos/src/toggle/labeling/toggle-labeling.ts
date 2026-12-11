import { Component, signal } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-toggle-labeling',
  templateUrl: './toggle-labeling.html',
  imports: [DfLabel, DfToggle]
})
export class DfDemoToggleLabeling {
  readonly bare = signal(true);
  readonly outside = signal(true);
  readonly forId = signal(true);
}
