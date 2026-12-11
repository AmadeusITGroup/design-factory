import { Component } from '@angular/core';

@Component({
  template: `
    <div id="sizes" style="max-width: 900px; padding: 8px">
      <h3>Small</h3>
      <form id="size-sm" class="form-sm mb-7">
        <fieldset>
          <legend>Legend</legend>
          <div class="form-check">
            <input class="form-check-input" type="checkbox" id="checkbox-size-sm-selected" checked />
            <label class="form-check-label" for="checkbox-size-sm-selected">Default checkbox</label>
          </div>
          <div class="form-check">
            <input class="form-check-input" type="checkbox" id="checkbox-size-sm-unselected" />
            <label class="form-check-label" for="checkbox-size-sm-unselected">Default checkbox</label>
          </div>
          <div class="form-check">
            <input
              class="form-check-input"
              type="checkbox"
              id="checkbox-size-sm-indeterminate-unchecked"
              [indeterminate]="true"
            />
            <label class="form-check-label" for="checkbox-size-sm-indeterminate-unchecked"
              >Default partial checkbox</label
            >
          </div>
        </fieldset>
      </form>

      <h3>Large</h3>
      <form id="size-lg" class="form-lg">
        <fieldset>
          <legend>Legend</legend>
          <div class="form-check">
            <input class="form-check-input" type="checkbox" id="checkbox-size-lg-selected" checked />
            <label class="form-check-label" for="checkbox-size-lg-selected">Default checkbox</label>
          </div>
          <div class="form-check">
            <input class="form-check-input" type="checkbox" id="checkbox-size-lg-unselected" />
            <label class="form-check-label" for="checkbox-size-lg-unselected">Default checkbox</label>
          </div>
          <div class="form-check">
            <input
              class="form-check-input"
              type="checkbox"
              id="checkbox-size-lg-indeterminate-unchecked"
              [indeterminate]="true"
            />
            <label class="form-check-label" for="checkbox-size-lg-indeterminate-unchecked"
              >Default partial checkbox</label
            >
          </div>
        </fieldset>
      </form>
    </div>
  `
})
export class LegacyCheckboxSizes {}
