import { Component } from '@angular/core';
import { DfSliderModule } from '@design-factory/design-factory/slider';

@Component({
  selector: 'df-demo-old-slider-disabled',
  templateUrl: './slider-disabled.html',
  imports: [DfSliderModule]
})
export class NgbdSliderDisabled {
  simpleDisabledSlider = {
    value: 50,
    options: {
      floor: 0,
      ceil: 100,
      disabled: true,
      ariaLabelledBy: 'disabledSimpleSliderId',
      animate: false
    }
  };

  doubleDisabledSlider = {
    minValue: 20,
    maxValue: 80,
    options: {
      floor: 0,
      ceil: 100,
      disabled: true,
      ariaLabel: 'Label minimum value',
      ariaLabelHigh: 'Label maximum value',
      animate: false
    }
  };
}
