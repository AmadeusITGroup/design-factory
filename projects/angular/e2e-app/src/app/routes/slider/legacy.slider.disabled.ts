import { Component } from '@angular/core';
import { SliderComponent } from '@agnos-ui/angular-bootstrap';

@Component({
  imports: [SliderComponent],
  template: `<span id="simpleSliderId">Label</span>
    <div auSlider [auAriaLabelledBy]="ariaLabelledBy" [auValues]="[50]" auDisabled></div>
    <div auSlider [auValues]="[20, 80]" [auAriaLabel]="ariaLabel"></div> `
})
export class LegacySliderDisabled {
  readonly ariaLabelledBy = () => `simpleSliderId`;
  readonly ariaLabel = (index: number) => {
    if (index === 0) {
      return `Label minimum value`;
    } else {
      return `Label maximum value`;
    }
  };
}
