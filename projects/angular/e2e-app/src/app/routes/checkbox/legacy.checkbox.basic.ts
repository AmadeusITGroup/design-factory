import { Component } from '@angular/core';

@Component({
  template: `
    <form id="basic" class="d-flex flex-column gap-3" style="max-width: 900px; padding: 8px">
      <div id="selected" class="form-check">
        <input class="form-check-input" type="checkbox" id="checkbox-basic-selected" checked />
        <label class="form-check-label" for="checkbox-basic-selected">Default checkbox</label>
      </div>

      <div id="unselected" class="form-check">
        <input class="form-check-input" type="checkbox" id="checkbox-basic-unselected" />
        <label class="form-check-label" for="checkbox-basic-unselected">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua.
        </label>
      </div>

      <div id="indeterminate" class="form-check">
        <input
          class="form-check-input"
          type="checkbox"
          id="checkbox-basic-indeterminate-unchecked"
          [indeterminate]="true"
        />
        <label class="form-check-label" for="checkbox-basic-indeterminate-unchecked">Default partial checkbox</label>
      </div>
    </form>
  `
})
export class LegacyCheckboxBasic {}
