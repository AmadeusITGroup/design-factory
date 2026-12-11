import { Component } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  selector: 'df-demo-form-field-basic',
  template: `
    <df-form-field>
      <df-label>Label</df-label>
      <input dfInput />
    </df-form-field>
  `,
  imports: [DfFormField, DfLabel, DfInput]
})
export class DfDemoFormFieldBasic {}
