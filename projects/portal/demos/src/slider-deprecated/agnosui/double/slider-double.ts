import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';

@Component({
  selector: 'df-demo-slider-deprecated-double',
  templateUrl: './slider-double.html',
  imports: [ReactiveFormsModule, SliderComponent]
})
export class AuSliderDeprecatedDouble {
  readonly sliderControl = new FormControl([20, 80]);
  readonly ariaLabel = (index: number) => {
    if (index === 0) {
      return `Label minimum value`;
    } else {
      return `Label maximum value`;
    }
  };
}
