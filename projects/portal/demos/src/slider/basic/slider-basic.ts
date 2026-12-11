import { Component, signal } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfSlider } from '@design-factory/angular/slider';

@Component({
  selector: 'df-demo-slider-basic',
  template: `
    <df-label [for]="basicSlider">Label</df-label>
    <df-slider #basicSlider min="0" max="100" [(value)]="value" />
  `,
  imports: [DfLabel, DfSlider]
})
export class DfDemoSliderBasic {
  readonly value = signal(50);
}
