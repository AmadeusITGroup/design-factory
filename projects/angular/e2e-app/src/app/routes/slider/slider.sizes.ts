import { Component } from '@angular/core';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfSlider } from '@design-factory/angular/slider';

@Component({
  template: ` <div style="display: flex; flex-direction: column; gap: 0.5rem">
    <df-label [for]="small">Small</df-label>
    <df-slider #small [value]="50" size="sm" />
    <df-label [for]="medium">Medium</df-label>
    <df-slider #medium [value]="50" />
    <df-label [for]="large">Large</df-label>
    <df-slider #large [value]="50" size="lg" />
  </div>`,
  imports: [DfLabel, DfSlider]
})
export class SliderSizes {}
