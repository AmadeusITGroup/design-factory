import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-bound-form-control-name-radio',
  template: `
    <div class="form-check">
      <input class="form-check-input" type="radio" value="one" [formControlName]="RADIO_CONTROLS['choice']" />
      <label class="form-check-label">One</label>
    </div>
    <div class="form-check">
      <input class="form-check-input" type="radio" value="two" [formControlName]="RADIO_CONTROLS['choice']" />
      <label class="form-check-label">Two</label>
    </div>
  `,
  imports: [ReactiveFormsModule]
})
export class BoundFormControlNameRadioComponent {
  readonly RADIO_CONTROLS = { choice: 'choice' };
}
