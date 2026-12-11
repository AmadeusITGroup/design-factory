import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-sizes-radio',
  template: `
    <form class="form-sm">
      <fieldset role="radiogroup" aria-labelledby="small-group">
        <legend id="small-group">Small</legend>
        <div class="form-check">
          <input class="form-check-input" type="radio" id="small-a" value="a" [formField]="smallField" />
          <label class="form-check-label" for="small-a">Option A</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" id="small-b" value="b" [formField]="smallField" />
          <label class="form-check-label" for="small-b">Option B</label>
        </div>
      </fieldset>
    </form>

    <form class="form-lg">
      <fieldset role="radiogroup" aria-labelledby="large-group">
        <legend id="large-group">Large</legend>
        <div class="form-check">
          <input class="form-check-input" type="radio" id="large-a" value="a" [formField]="largeField" />
          <label class="form-check-label" for="large-a">Option A</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" id="large-b" value="b" [formField]="largeField" />
          <label class="form-check-label" for="large-b">Option B</label>
        </div>
      </fieldset>
    </form>
  `,
  imports: [FormField]
})
export class SizesRadioComponent {
  smallField = form(signal('a'));
  largeField = form(signal('b'));
}
