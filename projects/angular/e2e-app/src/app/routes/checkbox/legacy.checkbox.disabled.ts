import { Component } from '@angular/core';

@Component({
  template: `
    <a id="before" href="#">Before</a>
    <form id="disabled" class="d-flex flex-column gap-3" style="width: fit-content; padding: 8px">
      <div id="disabled-unchecked" class="form-check">
        <input class="form-check-input" type="checkbox" id="checkbox-disabled-unchecked" disabled />
        <label class="form-check-label" for="checkbox-disabled-unchecked">Disabled checkbox</label>
      </div>

      <div id="disabled-checked" class="form-check">
        <input class="form-check-input" type="checkbox" id="checkbox-disabled-checked" disabled checked />
        <label class="form-check-label" for="checkbox-disabled-checked">Disabled checkbox</label>
      </div>

      <div id="disabled-indeterminate-unchecked" class="form-check">
        <input
          class="form-check-input"
          type="checkbox"
          id="checkbox-disabled-indeterminate-unchecked"
          disabled
          [indeterminate]="true"
        />
        <label class="form-check-label" for="checkbox-disabled-indeterminate-unchecked"
          >Disabled partial checkbox</label
        >
      </div>
    </form>
    <a id="after" href="#">After</a>
  `
})
export class LegacyCheckboxDisabled {}
