import { Component } from '@angular/core';
import { DfCheckbox, DfCheckboxGroup } from '@design-factory/angular/checkbox';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';

@Component({
  imports: [DfCheckbox, DfCheckboxGroup, DfFormField, DfLabel],
  template: `
    <div id="sizes" style="max-width: 900px; padding: 8px">
      <h3>Small</h3>
      <div id="size-sm">
        <df-form-field size="sm">
          <df-label>Legend</df-label>
          <df-checkbox-group>
            <df-checkbox [checked]="true">Default checkbox</df-checkbox>
            <df-checkbox>Default checkbox</df-checkbox>
            <df-checkbox [indeterminate]="true">Default partial checkbox</df-checkbox>
          </df-checkbox-group>
        </df-form-field>
      </div>

      <h3>Large</h3>
      <div id="size-lg">
        <df-form-field size="lg">
          <df-label>Legend</df-label>
          <df-checkbox-group>
            <df-checkbox [checked]="true">Default checkbox</df-checkbox>
            <df-checkbox>Default checkbox</df-checkbox>
            <df-checkbox [indeterminate]="true">Default partial checkbox</df-checkbox>
          </df-checkbox-group>
        </df-form-field>
      </div>
    </div>
  `
})
export class CheckboxSizes {}
