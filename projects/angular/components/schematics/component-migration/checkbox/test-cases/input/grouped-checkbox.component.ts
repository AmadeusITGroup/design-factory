import { Component } from '@angular/core';

@Component({
  imports: [],
  template: `
    <fieldset *ngIf="showChannels">
      <legend>Channels</legend>
      <div class="form-check">
        <input class="form-check-input" type="checkbox" id="email" formControlName="email" />
        <label class="form-check-label" for="email" i18n="@@checkbox.email">Email</label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="checkbox" id="sms" formControlName="sms" />
        <label class="form-check-label" for="sms">SMS</label>
      </div>
    </fieldset>

    <div
      aria-label="Content types"
      class="btn-group btn-group-sm df-btn-group-spaced custom-checkbox-buttons"
      role="group"
      *ngIf="showContentTypes"
      data-testid="content-types"
    >
      <input class="btn-check" type="checkbox" id="images" formControlName="images" />
      <label class="btn btn-outline-primary" for="images" i18n="@@checkbox.images">Images</label>
      <input class="btn-check" type="checkbox" id="videos" formControlName="videos" />
      <label class="btn btn-outline-primary" for="videos">Videos</label>
    </div>
  `
})
export class GroupedCheckboxComponent {
  readonly showChannels = true;
  readonly showContentTypes = true;
}
