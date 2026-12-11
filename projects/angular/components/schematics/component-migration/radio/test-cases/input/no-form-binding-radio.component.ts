import { Component } from '@angular/core';

@Component({
  selector: 'app-no-form-binding-radio',
  template: `
    <form class="form-sm">
      <fieldset role="radiogroup" aria-labelledby="sizes-group">
        <legend id="sizes-group">Sizes demo</legend>
        <div class="form-check">
          <input class="form-check-input" type="radio" name="sizes" id="sizes-a" value="a" checked />
          <label class="form-check-label" for="sizes-a">Option A</label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" name="sizes" id="sizes-b" value="b" />
          <label class="form-check-label" for="sizes-b">Option B</label>
        </div>
      </fieldset>
    </form>
  `
})
export class NoFormBindingRadioComponent {}
