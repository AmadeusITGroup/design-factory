import { Component, input } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfRangeSlider, DfSlider } from '@design-factory/angular/slider';

@Component({
  template: ` <div style="display: flex; gap: 0; margin-bottom: 1rem">
      <df-label [for]="verticalSlider" style="flex: 1">Label</df-label>
      <df-label style="flex: 1">Label</df-label>
    </div>
    <div style="display: flex; gap: 0; height: 300px">
      <div style="flex: 1">
        <df-slider
          #verticalSlider
          vertical
          [showTicks]="showTicks()"
          [showTickValues]="showTickValues()"
          [showValueLabels]="showValueLabels()"
          [showMinMaxLabels]="showMinMaxLabels()"
          [flip]="flip()"
          [tickInterval]="20"
          [value]="50"
        />
      </div>
      <div style="flex: 1">
        <df-range-slider
          vertical
          [showTicks]="showTicks()"
          [showTickValues]="showTickValues()"
          [showValueLabels]="showValueLabels()"
          [showMinMaxLabels]="showMinMaxLabels()"
          [flip]="flip()"
          [tickInterval]="20"
          [value]="[20, 80]"
          [ariaLabel]="ariaLabel"
        />
      </div>
    </div>`,
  imports: [DfLabel, DfRangeSlider, DfSlider]
})
export class SliderVertical {
  readonly showTicks = input(false);
  readonly showTickValues = input(true, { transform: (value: unknown) => (value === 'false' ? false : true) });
  readonly showValueLabels = input(true, { transform: (value: unknown) => (value === 'false' ? false : true) });
  readonly showMinMaxLabels = input(true, { transform: (value: unknown) => (value === 'false' ? false : true) });
  readonly flip = input(false);
  readonly ariaLabel = (index: number) => {
    if (index === 0) {
      return `Label minimum value`;
    } else {
      return `Label maximum value`;
    }
  };
}
