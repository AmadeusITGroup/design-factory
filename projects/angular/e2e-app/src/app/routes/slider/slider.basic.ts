import { Component, input } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfSlider } from '@design-factory/angular/slider';

@Component({
  imports: [DfLabel, DfSlider],
  template: `<df-label [for]="slider">Label</df-label>
    <df-slider
      #slider
      [showTicks]="showTicks()"
      [showTickValues]="showTickValues()"
      [showValueLabels]="showValueLabels()"
      [showMinMaxLabels]="showMinMaxLabels()"
      [flip]="flip()"
      [tickInterval]="20"
      [value]="50"
    />`
})
export class SliderBasic {
  readonly showTicks = input(false);
  readonly showTickValues = input(true, { transform: (value: unknown) => (value === 'false' ? false : true) });
  readonly showValueLabels = input(true, { transform: (value: unknown) => (value === 'false' ? false : true) });
  readonly showMinMaxLabels = input(true, { transform: (value: unknown) => (value === 'false' ? false : true) });
  readonly flip = input(false);
}
