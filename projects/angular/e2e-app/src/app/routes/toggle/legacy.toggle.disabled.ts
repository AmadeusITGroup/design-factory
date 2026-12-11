import { Component } from '@angular/core';

@Component({
  template: `
    <a id="before" href="#">Before</a>

    <div id="shared-disabled" class="d-flex flex-column gap-2" style="width: fit-content; padding: 5px">
      <div id="disabled-primary-off-side">
        <div class="form-check form-switch">
          <input class="form-check-input" type="checkbox" disabled id="disabled-primary-off-side-input" />
          <label for="disabled-primary-off-side-input" class="form-check-label">Disconnected</label>
        </div>
      </div>

      <div id="disabled-primary-on-side">
        <div class="form-check form-switch">
          <input class="form-check-input" type="checkbox" disabled checked id="disabled-primary-on-side-input" />
          <label for="disabled-primary-on-side-input" class="form-check-label">Connected</label>
        </div>
      </div>

      <div id="disabled-success-off-side">
        <div class="form-check form-switch">
          <input
            class="form-check-input df-switch-success"
            type="checkbox"
            disabled
            id="disabled-success-off-side-input"
          />
          <label for="disabled-success-off-side-input" class="form-check-label">Disconnected</label>
        </div>
      </div>

      <div id="disabled-success-on-side">
        <div class="form-check form-switch">
          <input
            class="form-check-input df-switch-success"
            type="checkbox"
            disabled
            checked
            id="disabled-success-on-side-input"
          />
          <label for="disabled-success-on-side-input" class="form-check-label">Connected</label>
        </div>
      </div>
    </div>

    <a id="after" href="#">After</a>
  `
})
export class LegacyToggleDisabled {}
