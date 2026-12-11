import { Component } from '@angular/core';
import { SliderComponent, SliderHandleDirective } from '@agnos-ui/angular-bootstrap';
import { DfSlider } from '@design-factory/angular/slider';

@Component({
  selector: 'app-inline-agnos-slider',
  imports: [SliderComponent, SliderHandleDirective, DfSlider],
  template: `
    <div auSlider [(auValues)]="range" [auMin]="0" [auMax]="100"></div>
    <div auSlider [auValues]="[50]" (auValuesChange)="onChange($event)">
      <ng-template auSliderHandle let-item="item">{{ item.value }}</ng-template>
    </div>
    <df-slider [(value)]="volume" />
  `
})
export class InlineAgnosSliderComponent {
  range = [20, 80];
  volume = 50;

  onChange(values: number[]) {
    this.range = values;
  }
}
