import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-mixed-content-layout-wrapper-radio',
  template: `
    <div class="d-flex mt-3">
      <div class="col-4 form-check">
        <input class="form-check-input" type="radio" value="first" formControlName="choice" />
        <label class="form-check-label" for="first">First</label>
      </div>
      <div class="col-4">
        <div class="form-check">
          <input class="form-check-input" type="radio" value="second" formControlName="choice" />
          <label class="form-check-label" for="second">Second</label>
          <span class="fa-info-circle">Info</span>
        </div>
      </div>
      <div class="col-4">
        <span>Extra content</span>
      </div>
    </div>
  `,
  imports: [ReactiveFormsModule]
})
export class MixedContentLayoutWrapperRadioComponent {
  choice = new FormControl('first');
}
