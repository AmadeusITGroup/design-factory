import { Component } from '@angular/core';

@Component({
  selector: 'app-non-standalone-radio',
  template: `
    <fieldset role="radiogroup" aria-labelledby="module-group">
      <legend id="module-group">Module radios</legend>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="module-a" value="a" [formControl]="control" />
        <label class="form-check-label" for="module-a">Option A</label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="module-b" value="b" [formControl]="control" />
        <label class="form-check-label" for="module-b">Option B</label>
      </div>
    </fieldset>
  `,
  standalone: false
})
export class NonStandaloneRadioComponent {
  control = { value: 'a' };
}
