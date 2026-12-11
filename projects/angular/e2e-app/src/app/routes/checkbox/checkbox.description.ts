import { Component } from '@angular/core';
import { DfCheckbox } from '@design-factory/angular/checkbox';
import { DfFormField, DfHint, DfLabel } from '@design-factory/angular/form-field';

@Component({
  imports: [DfCheckbox, DfFormField, DfHint, DfLabel],
  template: `
    <div id="checkbox-description" style="max-width: 900px; padding: 8px">
      <div id="description-without-df-label" class="mb-4">
        <df-form-field>
          <df-checkbox>Receive product updates</df-checkbox>
          <df-hint>We will only send product news and release notes.</df-hint>
        </df-form-field>
      </div>

      <div id="description-with-df-label">
        <df-form-field>
          <df-label>Product updates</df-label>
          <df-checkbox>Receive product updates</df-checkbox>
          <df-hint>We will only send product news and release notes.</df-hint>
        </df-form-field>
      </div>
    </div>
  `
})
export class CheckboxDescription {}
