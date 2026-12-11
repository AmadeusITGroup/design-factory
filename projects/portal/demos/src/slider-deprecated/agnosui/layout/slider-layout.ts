import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';

@Component({
  selector: 'df-demo-slider-deprecated-layout',
  templateUrl: './slider-layout.html',
  imports: [ReactiveFormsModule, SliderComponent]
})
export class AuSliderDeprecatedLayout {
  readonly horizontalSimpleControlAu = new FormControl([50]);
  readonly horizontalRangeControlAu = new FormControl([20, 80]);
  readonly verticalSimpleControlAu = new FormControl([50]);
  readonly verticalRangeControlAu = new FormControl([20, 80]);

  readonly ariaLabelledByHorizontal = () => `layoutHorizontalSimpleSliderIdAU`;
  readonly ariaLabel = (index: number) => {
    if (index === 0) {
      return `Label minimum value`;
    } else {
      return `Label maximum value`;
    }
  };
  readonly ariaLabelledByVertical = () => `layoutVerticalSimpleSliderIdAU`;
}
