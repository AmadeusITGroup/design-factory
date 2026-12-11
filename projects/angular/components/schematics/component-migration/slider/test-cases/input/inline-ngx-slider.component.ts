import { DfSlider } from '@design-factory/angular/slider';
import { Component } from '@angular/core';
import { DfSliderModule, Options } from '@design-factory/design-factory/slider';

@Component({
  selector: 'app-inline-ngx-slider',
  imports: [DfSliderModule, DfSlider],
  template: `
    <ngx-slider [(value)]="volume" [options]="options"></ngx-slider>
    <ngx-slider
      [(value)]="low"
      [(highValue)]="high"
      [options]="{ floor: 0, ceil: 100, step: 5, showTicks: true }"
    ></ngx-slider>
    <df-slider [(value)]="volume" />
  `
})
export class InlineNgxSliderComponent {
  volume = 20;
  low = 10;
  high = 80;
  options: Options = { floor: 0, ceil: 10 };
}
