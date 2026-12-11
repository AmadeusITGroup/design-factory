import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { DfRangeSlider, DfSlider } from '@design-factory/angular/slider';

@Component({
  imports: [DfRangeSlider, DfSlider, JsonPipe],
  template: `<df-slider [value]="50" [ariaLabel]="ariaLabel" (valueChange)="singleEmitted.set($event)" />
    <span id="single-output">{{ singleEmitted() | json }}</span>

    <df-range-slider [value]="[20, 80]" [ariaLabel]="rangeAriaLabel" (valueChange)="rangeEmitted.set($event)" />
    <span id="range-output">{{ rangeEmitted() | json }}</span>`
})
export class SliderOutput {
  readonly ariaLabel = () => 'Value';
  readonly rangeAriaLabel = (index: number) => (index === 0 ? 'Minimum' : 'Maximum');
  readonly singleEmitted = signal<number | null>(null);
  readonly rangeEmitted = signal<number[] | null>(null);
}
