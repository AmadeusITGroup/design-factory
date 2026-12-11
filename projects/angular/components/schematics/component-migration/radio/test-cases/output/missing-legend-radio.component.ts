import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';
import { Component, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-missing-legend-radio',
  template: `
    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-radio-group class="form-group row" aria-labelledby="area-availability-label" formControlName="areaAvailability">
      @for (item of areaOptions; track item.value) {
          <df-radio [value]="item.value" class="col-sm-4">{{ item.label }}</df-radio>
      }
    </df-radio-group>

    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <df-radio-group aria-labelledby="cabin-label" [formField]="cabinField">
        <df-radio value="economy" id="cabin-economy">Economy</df-radio>
        <df-radio value="business" id="cabin-business">Business</df-radio>
    </df-radio-group>
  `,
  imports: [ReactiveFormsModule, FormField, DfRadio, DfRadioGroup]
})
export class MissingLegendRadioComponent {
  areaOptions = [
    { value: 'domestic', label: 'Domestic' },
    { value: 'international', label: 'International' }
  ];
  cabinField = form(signal('economy'));
}
