import { Component } from '@angular/core';
import { DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-form-field-hints',
  template: `
    <df-form-field>
      <df-label>Booking reference</df-label>
      <input dfInput />
      <df-hint>Provide your booking reference here</df-hint>
      <df-hint
        >Booking reference is a unique identifier for your booking. It can be found in your confirmation email.</df-hint
      >
    </df-form-field>
  `,
  imports: [DfFormField, DfLabel, DfInput, DfHint]
})
export class DfDemoFormFieldHints {}
