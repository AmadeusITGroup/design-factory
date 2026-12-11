import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-layout-wrapped-radio',
  template: `
    <div class="radio-options">
      <div class="mt-2">
        <label class="col-sm-3 fw-500" for="first">
          <input class="form-check-input" type="radio" name="choice" value="first" formControlName="choice" />
          First
        </label>
      </div>
      <div class="mt-2">
        <label class="col-sm-3 fw-500" for="second">
          <input class="form-check-input" type="radio" name="choice" value="second" formControlName="choice" />
          Second
        </label>
      </div>
      <div class="mt-2">
        <div class="form-check">
          <input class="form-check-input" type="radio" name="choice" value="third" formControlName="choice" />
          <label class="form-check-label" for="third">Third</label>
        </div>
      </div>
      <div class="mt-2">
        <div class="form-check">
          <input class="form-check-input" type="radio" name="choice" value="fourth" formControlName="choice" />
          <label class="form-check-label" for="fourth">Fourth</label>
        </div>
      </div>
    </div>
  `,
  imports: [ReactiveFormsModule]
})
export class LayoutWrappedRadioComponent {
  choice = new FormControl('first');
}
