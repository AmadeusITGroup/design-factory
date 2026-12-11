import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-partial-sequence-radio',
  template: `
    <div class="form-check">
      <input class="form-check-input" type="radio" value="first" formControlName="choice" />
      <label class="form-check-label">First</label>
    </div>
    <div class="col-4">
      <div class="form-check">
        <input class="form-check-input" type="radio" value="second" formControlName="choice" />
        <label class="form-check-label">Second</label>
        <span class="fa-info-circle">Info</span>
      </div>
    </div>
  `,
  imports: [ReactiveFormsModule]
})
export class PartialSequenceRadioComponent {}
