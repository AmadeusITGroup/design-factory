import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  imports: [DfToggle, ReactiveFormsModule],
  template: `
    <a id="before" href="#">Before</a>

    <div
      id="shared-disabled"
      style="display: flex; flex-direction: column; gap: 0.5rem; width: fit-content; padding: 5px"
    >
      <div id="disabled-primary-off-side">
        <df-toggle [formControl]="offControl" aria-label="Disconnected">Disconnected</df-toggle>
      </div>

      <div id="disabled-primary-on-side">
        <df-toggle [formControl]="onControl" aria-label="Connected">Connected</df-toggle>
      </div>
    </div>

    <a id="after" href="#">After</a>
  `
})
export class ToggleDisabled {
  readonly offControl = new FormControl({ value: false, disabled: true });
  readonly onControl = new FormControl({ value: true, disabled: true });
}
