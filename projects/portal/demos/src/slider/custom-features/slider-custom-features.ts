import { Component, signal, computed } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfRangeSlider, DfSlider } from '@design-factory/angular/slider';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-slider-custom-features',
  templateUrl: './slider-custom-features.html',
  styles: `
    .toggle-grid-columns {
      grid-template-columns: auto auto;
    }
  `,
  imports: [DfRangeSlider, DfSlider, DfSeparator, DfLabel, DfToggle]
})
export class DfDemoSliderCustomFeatures {
  readonly showTicks = signal(false);
  readonly showTickValues = signal(true);
  readonly showValueLabels = signal(true);
  readonly showMinMaxLabels = signal(true);
  readonly disableShowTicksValues = computed(() => (!this.showTicks() ? true : false));

  readonly singleValue = signal(50);
  readonly rangeValue = signal([20, 80]);

  readonly rangeAriaLabel = (index: number) => (index === 0 ? 'Minimum value' : 'Maximum value');
}
