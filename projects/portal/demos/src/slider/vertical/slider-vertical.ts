import { Component, signal } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfRangeSlider, DfSlider } from '@design-factory/angular/slider';

@Component({
  selector: 'df-demo-slider-vertical',
  template: `
    <div class="d-flex gap-0">
      <df-label [for]="verticalSingleSlider" class="flex-fill">Single</df-label>
      <df-label class="flex-fill">Range</df-label>
    </div>
    <div class="d-flex gap-0 slider-container">
      <div class="flex-fill">
        <df-slider vertical min="0" max="100" #verticalSingleSlider [(value)]="singleValue" />
      </div>
      <div class="flex-fill">
        <df-range-slider vertical min="0" max="100" [(value)]="rangeValue" [ariaLabel]="rangeAriaLabel" />
      </div>
    </div>
  `,
  styles: [
    `
      .slider-container {
        height: 300px;
      }
    `
  ],
  imports: [DfLabel, DfRangeSlider, DfSlider]
})
export class DfDemoSliderVertical {
  readonly singleValue = signal(50);
  readonly rangeValue = signal([20, 80]);

  readonly rangeAriaLabel = (index: number) => (index === 0 ? 'Minimum value' : 'Maximum value');
}
