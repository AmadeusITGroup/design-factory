import { Component } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { DfSliderModule, Options } from '@design-factory/design-factory/slider';

@Component({
  selector: 'df-demo-old-slider-double',
  templateUrl: './slider-double.html',
  imports: [DfSliderModule, ReactiveFormsModule]
})
export class NgbdSliderDouble {
  sliderForm = new FormGroup({
    sliderControl: new FormControl([20, 80])
  });
  options: Options = {
    floor: 0,
    ceil: 100,
    ariaLabel: 'Label minimum value',
    ariaLabelHigh: 'Label maximum value',
    animate: false
  };
}
