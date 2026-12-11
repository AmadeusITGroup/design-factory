import { Component } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-form-field-label-tooltip',
  template: `
    <df-form-field>
      <df-label
        infoTooltip="Booking reference is a unique identifier for your booking. It can be found in your confirmation email."
        infoAriaLabel="More information about booking reference"
      >
        Booking reference
      </df-label>
      <input dfInput />
    </df-form-field>
  `,
  imports: [DfFormField, DfLabel, DfInput]
})
export class DfDemoFormFieldLabelTooltip {}
