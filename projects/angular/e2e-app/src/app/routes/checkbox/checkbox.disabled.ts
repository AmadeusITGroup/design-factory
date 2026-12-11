import { Component } from '@angular/core';
import { DfCheckbox } from '@design-factory/angular/checkbox';

@Component({
  imports: [DfCheckbox],
  template: `
    <a id="before" href="#">Before</a>
    <div id="disabled" class="df-nested-checkboxes" style="width: fit-content; padding: 8px">
      <div id="disabled-unchecked"><df-checkbox disabled>Disabled checkbox</df-checkbox></div>
      <div id="disabled-checked"><df-checkbox disabled [checked]="true">Disabled checkbox</df-checkbox></div>
      <div id="disabled-indeterminate-unchecked">
        <df-checkbox disabled [indeterminate]="true">Disabled partial checkbox</df-checkbox>
      </div>
    </div>
    <a id="after" href="#">After</a>
  `
})
export class CheckboxDisabled {}
