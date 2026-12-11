import { Component, input } from '@angular/core';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  imports: [DfToggle],
  template: `
    <div id="sizes" style="display: flex; flex-direction: column; gap: 0.5rem; width: fit-content; padding: 5px">
      <div id="size-sm">
        <df-toggle size="sm" [checked]="checked()" aria-label="Connection">
          {{ checked() ? 'Connected' : 'Disconnected' }}
        </df-toggle>
      </div>

      <div id="size-default">
        <df-toggle size="md" [checked]="checked()" aria-label="Connection">
          {{ checked() ? 'Connected' : 'Disconnected' }}
        </df-toggle>
      </div>

      <div id="size-lg">
        <df-toggle size="lg" [checked]="checked()" aria-label="Connection">
          {{ checked() ? 'Connected' : 'Disconnected' }}
        </df-toggle>
      </div>
    </div>
  `
})
export class ToggleSizes {
  readonly checked = input(false);
}
