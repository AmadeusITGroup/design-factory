import { booleanAttribute, Component, input, signal } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  imports: [DfLabel, DfToggle],
  template: `
    <div
      id="click-handling"
      style="display: flex; flex-direction: column; gap: 0.5rem; width: fit-content; padding: 5px"
    >
      <df-label id="click-handling-label" [for]="clickHandlingToggle">Connection</df-label>
      <df-toggle #clickHandlingToggle id="click-handling-input" [(checked)]="checked" [disabled]="disabled()">
        {{ checked() ? 'On' : 'Off' }}
      </df-toggle>
    </div>
  `
})
export class ToggleClickHandling {
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly checked = signal(false);
}
