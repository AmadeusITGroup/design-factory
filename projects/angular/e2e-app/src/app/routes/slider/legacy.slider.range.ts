import { Component } from '@angular/core';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';

@Component({
  template: ` <div auSlider [auValues]="[20, 80]" [auAriaLabel]="ariaLabel"></div>`,
  imports: [SliderComponent]
})
export class LegacySliderRange {
  readonly ariaLabel = (index: number) => {
    if (index === 0) {
      return `Label minimum value`;
    } else {
      return `Label maximum value`;
    }
  };
}
