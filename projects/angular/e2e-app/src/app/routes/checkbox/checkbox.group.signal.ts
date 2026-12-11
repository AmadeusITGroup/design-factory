import { Component, signal } from '@angular/core';
import { apply, form, FormField } from '@angular/forms/signals';
import {
  atLeastOneChecked,
  DfCheckbox,
  DfCheckboxGroup,
  DfCheckboxGroupParent
} from '@design-factory/angular/checkbox';
import { DfError, DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';

@Component({
  imports: [DfCheckbox, DfCheckboxGroup, DfCheckboxGroupParent, DfError, DfFormField, DfHint, DfLabel, FormField],
  template: `
    <div id="group-component-signal" style="max-width: 900px; padding: 8px">
      <div id="group-simple" class="mb-5">
        <form>
          <df-form-field>
            <df-label>Select your option(s)</df-label>
            <df-checkbox-group>
              <df-checkbox [checked]="model().simpleChannels[0]">Option 1</df-checkbox>
              <df-checkbox [checked]="model().simpleChannels[1]">Option 2</df-checkbox>
              <df-checkbox [checked]="model().simpleChannels[2]">Option 3</df-checkbox>
            </df-checkbox-group>
          </df-form-field>
        </form>
      </div>

      <div id="group-validation">
        <form novalidate>
          <df-form-field>
            <df-label>Select your option(s)</df-label>
            <df-checkbox-group [formField]="preferences.channels">
              <df-checkbox-group-parent>Options summary</df-checkbox-group-parent>
              <df-checkbox id="signal-option-0" [formField]="preferences.channels.option1">Option 1</df-checkbox>
              <df-checkbox id="signal-option-1" [formField]="preferences.channels.option2">Option 2</df-checkbox>
              <df-checkbox id="signal-option-2" [formField]="preferences.channels.option3">Option 3</df-checkbox>
            </df-checkbox-group>
            <df-error id="signal-group-validation-error" on="atLeastOneChecked">Error message goes here</df-error>
            <df-hint id="signal-group-validation-hint">Select at least 1 option. This is a help message.</df-hint>
          </df-form-field>
        </form>
      </div>
    </div>
  `
})
export class CheckboxGroupComponentSignal {
  protected readonly model = signal({
    simpleChannels: [true, true, true],
    channels: { option1: true, option2: false, option3: true }
  });

  readonly preferences = form(this.model, (schemaPath) => {
    apply(schemaPath.channels, atLeastOneChecked);
  });
}
