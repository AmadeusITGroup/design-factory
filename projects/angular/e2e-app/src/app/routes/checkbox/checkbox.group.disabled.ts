import { Component } from '@angular/core';
import { DfCheckbox, DfCheckboxGroup, DfCheckboxGroupParent } from '@design-factory/angular/checkbox';
import { DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';

@Component({
  imports: [DfCheckbox, DfCheckboxGroup, DfCheckboxGroupParent, DfFormField, DfHint, DfLabel],
  template: `
    <div id="group-disabled" style="max-width: 900px; padding: 8px">
      <div id="group-disabled-simple" class="mb-5">
        <df-form-field>
          <df-label>Select your option(s)</df-label>
          <df-checkbox-group disabled>
            <df-checkbox [checked]="true">Option 1</df-checkbox>
            <df-checkbox [checked]="true">Option 2</df-checkbox>
            <df-checkbox [checked]="true">Option 3</df-checkbox>
          </df-checkbox-group>
        </df-form-field>
      </div>

      <div id="group-disabled-parent">
        <df-form-field>
          <df-label>Select your option(s)</df-label>
          <df-checkbox-group disabled>
            <df-checkbox-group-parent>Options summary</df-checkbox-group-parent>
            <df-checkbox [checked]="true">Option 1</df-checkbox>
            <df-checkbox>Option 2</df-checkbox>
            <df-checkbox [checked]="true">Option 3</df-checkbox>
          </df-checkbox-group>
          <df-hint>Select at least 1 option. This is a help message.</df-hint>
        </df-form-field>
      </div>
    </div>
  `
})
export class CheckboxGroupDisabled {}
