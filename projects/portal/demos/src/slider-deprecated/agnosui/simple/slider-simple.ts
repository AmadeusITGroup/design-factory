import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';

@Component({
  selector: 'df-demo-slider-deprecated-simple',
  templateUrl: './slider-simple.html',
  imports: [ReactiveFormsModule, SliderComponent]
})
export class AuSliderDeprecatedSimple {
  readonly sliderControl = new FormControl([50]);
  readonly ariaLabelledBy = () => `simpleSliderId`;
}
