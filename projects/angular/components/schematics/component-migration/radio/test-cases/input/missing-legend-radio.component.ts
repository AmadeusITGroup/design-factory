import { Component, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-missing-legend-radio',
  template: `
    <div role="radiogroup" class="form-group row" aria-labelledby="area-availability-label">
      @for (item of areaOptions; track item.value) {
        <div class="form-check col-sm-4">
          <input class="form-check-input" type="radio" [value]="item.value" formControlName="areaAvailability" />
          <label class="form-check-label">{{ item.label }}</label>
        </div>
      }
    </div>

    <fieldset role="radiogroup" aria-labelledby="cabin-label">
      <div class="form-check">
        <input class="form-check-input" type="radio" id="cabin-economy" value="economy" [formField]="cabinField" />
        <label class="form-check-label" for="cabin-economy">Economy</label>
      </div>
      <div class="form-check">
        <input class="form-check-input" type="radio" id="cabin-business" value="business" [formField]="cabinField" />
        <label class="form-check-label" for="cabin-business">Business</label>
      </div>
    </fieldset>
  `,
  imports: [ReactiveFormsModule, FormField]
})
export class MissingLegendRadioComponent {
  areaOptions = [
    { value: 'domestic', label: 'Domestic' },
    { value: 'international', label: 'International' }
  ];
  cabinField = form(signal('economy'));
}
