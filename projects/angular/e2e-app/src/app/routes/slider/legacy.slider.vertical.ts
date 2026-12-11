import { Component } from '@angular/core';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';

@Component({
  selector: 'df-demo-slider-layout',
  template: ` <div class="row mb-4">
      <div class="col-6">
        <span id="layoutVerticalSimpleSliderIdAU">Label</span>
      </div>
      <div class="col-6">
        <span>Label</span>
      </div>
    </div>
    <div class="row" style="height: 300px">
      <div class="col-6">
        <div
          auSlider
          [auVertical]="true"
          [auRtl]="true"
          [auValues]="[50]"
          [auAriaLabelledBy]="ariaLabelledByVertical"
        ></div>
      </div>
      <div class="col-6">
        <div
          auSlider
          [auVertical]="true"
          [auMin]="0"
          [auMax]="100"
          [auValues]="[20, 80]"
          [auAriaLabel]="ariaLabel"
        ></div>
      </div>
    </div>`,
  imports: [SliderComponent]
})
export class LegacySliderVertical {
  readonly ariaLabel = (index: number) => {
    if (index === 0) {
      return `Label minimum value`;
    } else {
      return `Label maximum value`;
    }
  };
  readonly ariaLabelledByVertical = () => `layoutVerticalSimpleSliderIdAU`;
}
