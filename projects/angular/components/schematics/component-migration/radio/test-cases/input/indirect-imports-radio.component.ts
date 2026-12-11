import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

const COMPONENT_IMPORTS = [FormField];

@Component({
  selector: 'app-indirect-imports-radio',
  template: `
    <fieldset role="radiogroup" aria-labelledby="indirect-group">
      <legend id="indirect-group">Indirect imports</legend>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="indirect-a" value="a" [formField]="field" />
        <label class="form-check-label" for="indirect-a">Option A</label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="indirect-b" value="b" [formField]="field" />
        <label class="form-check-label" for="indirect-b">Option B</label>
      </div>
    </fieldset>
  `,
  imports: COMPONENT_IMPORTS
})
export class IndirectImportsRadioComponent {
  field = form(signal('a'));
}
