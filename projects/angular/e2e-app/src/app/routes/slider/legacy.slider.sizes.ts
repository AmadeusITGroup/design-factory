import { Component } from '@angular/core';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';

@Component({
  template: ` <div class="d-flex flex-column gap-3">
    <span id="simpleSliderIdSmall">Small</span>
    <div auSlider [auAriaLabelledBy]="ariaLabelledBySmall" [auValues]="[50]" class="au-slider-sm"></div>
    <span id="simpleSliderId">Medium</span>
    <div auSlider [auAriaLabelledBy]="ariaLabelledByMedium" [auValues]="[50]"></div>
    <span id="simpleSliderIdLarge">Large</span>
    <div auSlider [auAriaLabelledBy]="ariaLabelledByLarge" [auValues]="[50]" class="au-slider-lg"></div>
  </div>`,
  imports: [SliderComponent]
})
export class LegacySliderSizes {
  readonly ariaLabelledBySmall = () => `simpleSliderIdSmall`;
  readonly ariaLabelledByMedium = () => `simpleSliderId`;
  readonly ariaLabelledByLarge = () => `simpleSliderIdLarge`;
}
