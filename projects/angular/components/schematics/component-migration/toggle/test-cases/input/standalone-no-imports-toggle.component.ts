import { Component } from '@angular/core';

@Component({
  selector: 'app-standalone-no-imports-toggle',
  template: `
    <div class="form-check form-switch">
      <label class="form-check-label df-form-switch-name df-form-switch-name-disabled"
        >Active
        <div class="df-form-switch-container">
          <input class="form-check-input" type="checkbox" disabled checked />
          <span class="form-check-label">On</span>
        </div>
      </label>
    </div>
  `
})
export class StandaloneNoImportsToggleComponent {}
