import { Component } from '@angular/core';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';

@Component({
  selector: 'df-demo-slider-deprecated-disabled',
  templateUrl: './slider-disabled.html',
  imports: [SliderComponent]
})
export class AuSliderDeprecatedDisabled {
  singleValue = [50];
  rangeValues = [20, 80];
}
