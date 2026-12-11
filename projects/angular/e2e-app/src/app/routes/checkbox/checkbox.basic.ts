import { Component } from '@angular/core';
import { DfCheckbox } from '@design-factory/angular/checkbox';
import { DfFormField } from '@design-factory/angular/form-field';

@Component({
  imports: [DfCheckbox, DfFormField],
  template: `
    <div id="basic" class="df-nested-checkboxes" style="max-width: 900px; padding: 8px">
      <div id="selected">
        <df-form-field><df-checkbox [checked]="true">Default checkbox</df-checkbox></df-form-field>
      </div>
      <div id="unselected">
        <df-form-field>
          <df-checkbox>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua.
          </df-checkbox>
        </df-form-field>
      </div>
      <div id="indeterminate">
        <df-form-field>
          <df-checkbox [indeterminate]="true">Default partial checkbox</df-checkbox>
        </df-form-field>
      </div>
    </div>
  `
})
export class CheckboxBasic {}
