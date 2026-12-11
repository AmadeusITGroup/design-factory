import { Component, input } from '@angular/core';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  imports: [DfToggle],
  template: `
    <div id="primary" style="width: fit-content; padding: 5px">
      <df-toggle [checked]="checked()" aria-label="Connection">
        {{ checked() ? 'Connected' : 'Disconnected' }}
      </df-toggle>
    </div>
  `
})
export class ToggleBasic {
  readonly checked = input(false);
}
