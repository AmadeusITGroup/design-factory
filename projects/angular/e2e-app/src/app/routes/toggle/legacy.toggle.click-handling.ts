import { booleanAttribute, Component, input, signal } from '@angular/core';

@Component({
  template: `
    <div id="click-handling" class="form-check form-switch" style="padding: 5px">
      <label
        id="click-handling-label"
        class="form-check-label df-form-switch-name"
        [class.df-form-switch-name-disabled]="disabled()"
      >
        Connection
        <div class="df-form-switch-container">
          <input
            class="form-check-input"
            type="checkbox"
            id="click-handling-input"
            [checked]="checked()"
            [disabled]="disabled()"
            (change)="checked.set($any($event.target).checked)"
          />
          <span id="click-handling-content" class="form-check-label">{{ checked() ? 'On' : 'Off' }}</span>
        </div>
      </label>
    </div>
  `
})
export class LegacyToggleClickHandling {
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly checked = signal(false);
}
