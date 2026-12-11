import { Component } from '@angular/core';

@Component({
  template: `
    <form id="mandatory" style="width: fit-content; padding: 8px">
      <div class="form-check">
        <input class="form-check-input" type="checkbox" id="checkbox-mandatory" required />
        <label class="form-check-label" for="checkbox-mandatory">
          Mandatory checkbox
          <span class="mandatory-indicator" aria-hidden="true">*</span>
        </label>
      </div>
    </form>
  `
})
export class LegacyCheckboxMandatory {}
