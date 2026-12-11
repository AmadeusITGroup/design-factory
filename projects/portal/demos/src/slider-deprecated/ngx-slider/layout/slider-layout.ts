import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DfSliderModule, Options } from '@design-factory/design-factory/slider';

interface SimpleSliderModel {
  control: FormControl;
  options: Options;
}

interface RangeSliderModel {
  controlGroup: FormGroup;
  options: Options;
}

@Component({
  selector: 'df-demo-old-slider-layout',
  templateUrl: './slider-layout.html',
  imports: [DfSliderModule, ReactiveFormsModule]
})
export class NgbdSliderLayout {
  horizontalSimpleSlider: SimpleSliderModel = {
    control: new FormControl(50),
    options: {
      floor: 0,
      ceil: 100,
      showSelectionBar: true,
      ariaLabelledBy: 'layoutHorizontalSimpleSliderId',
      ariaLabel: undefined, // needs to be set to `undefined` for arialLabeledBy to work
      animate: false
    }
  };

  horizontalRangeSlider: RangeSliderModel = {
    controlGroup: new FormGroup({
      control: new FormControl([20, 80])
    }),
    options: {
      floor: 0,
      ceil: 100,
      ariaLabel: 'Label minimum value',
      ariaLabelHigh: 'Label maximum value',
      animate: false
    }
  };

  verticalSimpleSlider: SimpleSliderModel = {
    control: new FormControl(50),
    options: {
      floor: 0,
      ceil: 100,
      vertical: true,
      showSelectionBar: true,
      rightToLeft: true,
      ariaLabelledBy: 'layoutVerticalSimpleSliderId',
      ariaLabel: undefined, // needs to be set to `undefined` for arialLabeledBy to work
      animate: false
    }
  };

  verticalRangeSlider: RangeSliderModel = {
    controlGroup: new FormGroup({
      control: new FormControl([20, 80])
    }),
    options: {
      floor: 0,
      ceil: 100,
      vertical: true,
      ariaLabel: 'Label minimum value',
      ariaLabelHigh: 'Label maximum value',
      animate: false
    }
  };
}
