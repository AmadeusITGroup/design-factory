import { Component } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfRangeSlider, DfSlider } from '@design-factory/angular/slider';

@Component({
  imports: [DfLabel, DfRangeSlider, DfSlider],
  template: `<df-label [for]="slider">Label</df-label>
    <df-slider #slider [value]="50" disabled />
    <df-range-slider [value]="[20, 80]" [ariaLabel]="ariaLabel" /> `
})
export class SliderDisabled {
  readonly ariaLabel = (index: number) => {
    if (index === 0) {
      return `Label minimum value`;
    } else {
      return `Label maximum value`;
    }
  };
}
