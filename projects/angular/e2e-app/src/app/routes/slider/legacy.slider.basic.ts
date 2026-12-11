import { Component, input } from '@angular/core';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';

@Component({
  imports: [SliderComponent],
  template: `<span id="simpleSliderId">Label</span>
    <div auSlider [auRtl]="!!rtl()" [auAriaLabelledBy]="ariaLabelledBy" [auValues]="[50]"></div>`
})
export class LegacySliderBasic {
  readonly rtl = input();
  readonly ariaLabelledBy = () => `simpleSliderId`;
}
