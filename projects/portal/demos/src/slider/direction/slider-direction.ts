import { Component, signal } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfRangeSlider, DfSlider } from '@design-factory/angular/slider';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-slider-direction',
  templateUrl: './slider-direction.html',
  styles: `
    .toggle-grid-columns {
      grid-template-columns: auto auto;
    }
    .slider-container {
      height: 300px;
    }
  `,
  imports: [DfRangeSlider, DfSlider, DfSeparator, DfLabel, DfToggle]
})
export class DfDemoSliderDirection {
  readonly flip = signal(false);

  readonly singleValue = signal(50);
  readonly rangeValue = signal([20, 80]);
  readonly verticalSingleValue = signal(50);
  readonly verticalRangeValue = signal([20, 80]);

  readonly rangeAriaLabel = (index: number) => (index === 0 ? 'Minimum value' : 'Maximum value');
}
