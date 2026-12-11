import { Component, input } from '@angular/core';

@Component({
  template: `
    <div id="primary" style="width: fit-content; padding: 5px">
      <div class="form-check form-switch">
        <input class="form-check-input" type="checkbox" [checked]="checked()" id="primary-input" />
        <label for="primary-input" class="form-check-label">{{ checked() ? 'Connected' : 'Disconnected' }}</label>
      </div>
    </div>

    <div id="success" style="width: fit-content; padding: 5px">
      <div class="form-check form-switch">
        <input class="form-check-input df-switch-success" type="checkbox" [checked]="checked()" id="success-input" />
        <label for="success-input" class="form-check-label">{{ checked() ? 'Connected' : 'Disconnected' }}</label>
      </div>
    </div>
  `
})
export class LegacyToggleBasic {
  readonly checked = input();
}
