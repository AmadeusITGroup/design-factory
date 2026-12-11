import { Component, input, numberAttribute } from '@angular/core';
import { DfRangeSlider } from '@design-factory/angular/slider';

@Component({
  template: `<df-range-slider
    [value]="[20, 80]"
    [showValueLabels]="showValueLabels()"
    [showMinMaxLabels]="showMinMaxLabels()"
    [minRange]="minRange()"
    [maxRange]="maxRange()"
    [ariaLabel]="ariaLabel"
  />`,
  imports: [DfRangeSlider]
})
export class SliderRange {
  readonly showValueLabels = input(true, { transform: (value: unknown) => (value === 'false' ? false : true) });
  readonly showMinMaxLabels = input(true, { transform: (value: unknown) => (value === 'false' ? false : true) });
  readonly minRange = input(0, { transform: (value: unknown) => numberAttribute(value, 0) });
  readonly maxRange = input(0, { transform: (value: unknown) => numberAttribute(value, 0) });
  readonly ariaLabel = (index: number) => {
    if (index === 0) {
      return `Label minimum value`;
    } else {
      return `Label maximum value`;
    }
  };
}
