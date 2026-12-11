import { Component } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  imports: [DfLabel, DfToggle, FormsModule, ReactiveFormsModule],
  template: `
    <a id="before" href="#">Before</a>

    <div
      id="reactive-forms"
      style="display: flex; flex-direction: column; gap: 0.5rem; width: fit-content; padding: 5px"
    >
      <df-label [for]="reactiveToggle">Connection</df-label>
      <df-toggle #reactiveToggle id="reactive-forms-toggle" [formControl]="connected">
        {{ connected.value ? 'On' : 'Off' }}
      </df-toggle>

      <output id="control-value">{{ connected.value ? 'on' : 'off' }}</output>
      <output id="control-touched">{{ connected.touched ? 'touched' : 'untouched' }}</output>
    </div>

    <button id="toggle-disabled" type="button" (click)="toggleDisabled()">Toggle disabled</button>

    <div
      id="template-driven"
      style="display: flex; flex-direction: column; gap: 0.5rem; width: fit-content; padding: 5px"
    >
      <df-label [for]="ngModelToggle">Notifications</df-label>
      <df-toggle #ngModelToggle id="template-driven-toggle" [(ngModel)]="notifications">
        {{ notifications ? 'On' : 'Off' }}
      </df-toggle>

      <output id="ng-model-value">{{ notifications ? 'on' : 'off' }}</output>
    </div>

    <a id="after" href="#">After</a>
  `
})
export class ToggleReactiveForms {
  readonly connected = new FormControl(false);
  notifications = false;

  toggleDisabled(): void {
    if (this.connected.disabled) {
      this.connected.enable();
    } else {
      this.connected.disable();
    }
  }
}
