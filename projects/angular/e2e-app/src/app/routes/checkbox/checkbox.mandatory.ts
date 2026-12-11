import { Component } from '@angular/core';
import { DfCheckbox } from '@design-factory/angular/checkbox';

@Component({
  imports: [DfCheckbox],
  template: `
    <div id="mandatory" style="width: fit-content; padding: 8px">
      <df-checkbox required>Mandatory checkbox</df-checkbox>
    </div>
  `
})
export class CheckboxMandatory {}
