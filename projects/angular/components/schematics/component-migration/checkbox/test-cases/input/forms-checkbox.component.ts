import { Component } from '@angular/core';

@Component({
  imports: [],
  template: `
    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="form-control" [formControl]="termsControl" />
      <label class="form-check-label" for="form-control">Form control</label>
    </div>

    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="form-field" [formField]="termsField" />
      <label class="form-check-label" for="form-field">Form field</label>
    </div>
  `
})
export class FormsCheckboxComponent {
  readonly termsControl = null;
  readonly termsField = null;
}
