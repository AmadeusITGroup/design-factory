import { Component } from '@angular/core';

@Component({
  imports: [],
  styles: [
    `
      .form-check-input:focus {
        outline: 0;
      }
    `
  ],
  template: `
    <div
      class="form-check mt-3 custom-checkbox-layout"
      *ngIf="showUpdates"
      data-testid="updates-checkbox"
      [attr.aria-describedby]="updatesDescription"
    >
      <input
        class="form-check-input"
        type="checkbox"
        id="updates"
        [checked]="updates"
        aria-label="Receive updates"
        i18n-aria-label="@@checkbox.updates.ariaLabel"
      />
      <label class="form-check-label" for="updates" i18n="@@checkbox.updates">Receive updates</label>
    </div>

    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="state-control" checked [checked]="dynamicChecked" />
      <label class="form-check-label" for="state-control">State control</label>
    </div>

    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="bare-i18n" />
      <label class="form-check-label" for="bare-i18n" i18n>Bare i18n</label>
    </div>

    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="described-i18n" />
      <label class="form-check-label" for="described-i18n" i18n="checkbox|Description@@checkbox.described"
        >Described i18n</label
      >
    </div>
  `
})
export class BasicCheckboxComponent {
  readonly showUpdates = true;
  readonly updatesDescription = 'updates-description';
  readonly updates = false;
  readonly dynamicChecked = false;
}
