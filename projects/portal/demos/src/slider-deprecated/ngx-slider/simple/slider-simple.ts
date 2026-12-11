import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DfSliderModule, Options } from '@design-factory/design-factory/slider';

@Component({
  selector: 'df-demo-old-slider-simple',
  templateUrl: './slider-simple.html',
  imports: [DfSliderModule, ReactiveFormsModule]
})
export class NgbdSliderSimple {
  sliderControl = new FormControl(50);
  options: Options = {
    floor: 0,
    ceil: 100,
    showSelectionBar: true,
    ariaLabelledBy: 'simpleSliderId',
    ariaLabel: undefined, // needs to be set to `undefined` for arialLabeledBy to work
    animate: false
  };
}
