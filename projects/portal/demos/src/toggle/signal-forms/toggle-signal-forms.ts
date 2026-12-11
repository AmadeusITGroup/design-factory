import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-toggle-signal-forms',
  templateUrl: './toggle-signal-forms.html',
  imports: [DfLabel, DfToggle, FormField]
})
export class DfDemoToggleSignalForms {
  private readonly model = signal({ connected: true });
  readonly signalForm = form(this.model);
}
