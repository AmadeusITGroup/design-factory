import { Component, signal } from '@angular/core';
import { disabled, form, FormField } from '@angular/forms/signals';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  imports: [DfLabel, DfToggle, FormField],
  template: `
    <a id="before" href="#">Before</a>

    <div id="signal-forms" style="display: flex; flex-direction: column; gap: 0.5rem; width: fit-content; padding: 5px">
      <df-label [for]="connectionToggle">Connection</df-label>
      <df-toggle #connectionToggle id="signal-forms-toggle" [formField]="signalForm.connected">
        {{ signalForm.connected().value() ? 'On' : 'Off' }}
      </df-toggle>

      <output id="field-value">{{ signalForm.connected().value() ? 'on' : 'off' }}</output>
      <output id="field-touched">{{ signalForm.connected().touched() ? 'touched' : 'untouched' }}</output>
    </div>

    <button id="toggle-disabled" type="button" (click)="disableConnected.set(!disableConnected())">
      Toggle disabled
    </button>

    <button id="focus-field" type="button" (click)="signalForm.connected().focusBoundControl()">Focus field</button>

    <a id="after" href="#">After</a>
  `
})
export class ToggleSignalForms {
  readonly model = signal({ connected: false });
  readonly disableConnected = signal(false);
  readonly signalForm = form(this.model, (path) => {
    disabled(path.connected, { when: () => this.disableConnected() });
  });
}
