import { Component, signal } from '@angular/core';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfOption, DfOptionGroup, DfSelect } from '@design-factory/angular/select';

@Component({
  selector: 'df-demo-select-declarations',
  imports: [DfFormField, DfLabel, DfSelect, DfOption, DfOptionGroup],
  template: `
    <df-form-field style="max-width: 420px">
      <df-label>City</df-label>
      <df-select [(value)]="city" placeholder="Select a city" clearable>
        <df-option-group label="Île-de-France">
          <df-option value="paris">Paris</df-option>
          <df-option value="versailles">Versailles</df-option>
        </df-option-group>
        <df-option-group label="Riviera">
          <df-option value="nice">Nice</df-option>
          <df-option value="cannes" disabled>Cannes</df-option>
        </df-option-group>
      </df-select>
    </df-form-field>
  `
})
export class DfDemoSelectDeclarations {
  readonly city = signal<string | null>(null);
}
