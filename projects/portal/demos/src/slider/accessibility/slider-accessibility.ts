import { Component, signal } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfRangeSlider, DfSlider } from '@design-factory/angular/slider';

@Component({
  selector: 'df-demo-slider-accessibility',
  templateUrl: './slider-accessibility.html',
  imports: [DfLabel, DfRangeSlider, DfSlider]
})
export class DfDemoSliderAccessibility {
  private readonly priceFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  });

  readonly labelledByValue = signal(50);
  readonly labelValue = signal([30, 70]);
  readonly valueTextValue = signal([200, 800]);

  readonly rangeAriaLabel = (index: number) => (index === 0 ? 'Minimum temperature' : 'Maximum temperature');
  readonly priceAriaLabel = (index: number) => (index === 0 ? 'Minimum price' : 'Maximum price');
  readonly priceAriaValueText = (value: number) => this.priceFormatter.format(value);
}
