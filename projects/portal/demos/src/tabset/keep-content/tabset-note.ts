import { Component, input, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-tabset-note',
  imports: [DfInput, FormField, DfFormField, DfLabel],
  template: `
    <df-form-field>
      <df-label>{{ label() }}</df-label>
      <input dfInput [formField]="form" />
    </df-form-field>
  `
})
export class TabsetNote {
  readonly label = input.required<string>();
  // This form belongs to the panel component, so destroying the component resets the draft.
  private readonly note = signal('Draft');
  readonly form = form(this.note);
}
