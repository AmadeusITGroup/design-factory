import { Directive, ElementRef, OnInit, input, inject } from '@angular/core';
import { DfDirectionDetectionService, RightToLeftDirectionEnum } from '@design-factory/design-factory/rtl';

/**
 * @deprecated DfSliderDirectionDirective is deprecated. Use {@link https://design-factory.amadeus.net/components/slider the new Slider component} instead.
 */
@Directive({
  selector: '[dfSliderDirection]'
})
export class DfSliderDirectionDirective implements OnInit {
  // Workaround due to bad export on @angular-slider/ngx-slider and https://github.com/angular/angular/issues/8277
  readonly dfSliderDirection = input.required<any>();

  private readonly elementRef = inject(ElementRef);
  private readonly rtlDirectionService = inject(DfDirectionDetectionService, { optional: true });

  ngOnInit() {
    if (this.rtlDirectionService) {
      const direction = this.rtlDirectionService.getPageDirection(this.elementRef);

      if (direction === RightToLeftDirectionEnum.RightToLeft) {
        this.dfSliderDirection().options.rightToLeft = true;
      }
    }
  }
}
