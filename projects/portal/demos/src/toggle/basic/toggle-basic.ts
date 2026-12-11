import { Component, signal } from '@angular/core';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-toggle-basic',
  templateUrl: './toggle-basic.html',
  imports: [DfToggle]
})
export class DfDemoToggleBasic {
  readonly connected = signal(true);
}
