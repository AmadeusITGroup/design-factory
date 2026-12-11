import { NgModule } from '@angular/core';
import { DfSliderDirectionDirective } from './direction/sliderdirection.directive';
import { SliderComponent } from './lib/slider.component';
import { SliderElementDirective } from './lib/slider-element.directive';
import { SliderHandleDirective } from './lib/slider-handle.directive';
import { SliderLabelDirective } from './lib/slider-label.directive';
import { TooltipWrapperComponent } from './lib/tooltip-wrapper.component';

/**
 * @deprecated DfSliderModule is deprecated.
 * Use {@link https://design-factory.amadeus.net/components/slider the new Slider component} instead.
 */
@NgModule({
  imports: [
    SliderComponent,
    SliderElementDirective,
    SliderHandleDirective,
    SliderLabelDirective,
    TooltipWrapperComponent,
    DfSliderDirectionDirective
  ],
  exports: [DfSliderDirectionDirective, SliderComponent]
})
export class DfSliderModule {}
