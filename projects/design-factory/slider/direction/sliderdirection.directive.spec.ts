import { Component, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DfSliderModule } from '../slider.module';
import { SliderComponent } from '../lib/slider.component';
import { Options } from '../lib/options';
import { describe, expect, it } from 'vitest';

@Component({
  template: ` <ngx-slider #s [(value)]="value" [options]="options" [dfSliderDirection]="s"></ngx-slider> `,
  imports: [DfSliderModule]
})
class TestNoRTLComponent {
  readonly ngSliderCmp = viewChild.required(SliderComponent);
  value = 100;
  options: Options = {
    floor: 0,
    ceil: 250
  };
}

@Component({
  template: `
    <div dir="rtl">
      <ngx-slider #s [(value)]="value" [options]="options" [dfSliderDirection]="s"></ngx-slider>
    </div>
  `,
  imports: [DfSliderModule]
})
class TestWithRTLComponent {
  readonly ngSliderCmp = viewChild.required(SliderComponent);
  value = 100;
  options: Options = {
    floor: 0,
    ceil: 250
  };
}

describe('Slider direction directive', () => {
  it('Should not change option of the ngx-slider when using ltr by default', async () => {
    const fixture = TestBed.createComponent(TestNoRTLComponent);
    const component: TestNoRTLComponent = fixture.componentInstance;
    await fixture.whenStable();

    const ngSliderCmp = component.ngSliderCmp();
    expect(ngSliderCmp).toBeDefined();
    expect(ngSliderCmp.options).toBeDefined();
    expect(ngSliderCmp.options.rightToLeft).not.toBeDefined();
  });

  it('Should add right to left option of the ngx-slider when using rtl', async () => {
    const fixture = TestBed.createComponent(TestWithRTLComponent);
    const component: TestWithRTLComponent = fixture.componentInstance;
    await fixture.whenStable();

    const ngSliderCmp = component.ngSliderCmp();
    expect(ngSliderCmp).toBeDefined();
    expect(ngSliderCmp.options).toBeDefined();
    expect(ngSliderCmp.options.rightToLeft).toBeTruthy();
  });
});
