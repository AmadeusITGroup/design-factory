import { NgTemplateOutlet } from '@angular/common';
import { Component, Input, TemplateRef } from '@angular/core';

/**
 * @deprecated TooltipWrapperComponent is deprecated. Use {@link https://design-factory.amadeus.net/components/slider the new Slider component} instead.
 */
@Component({
  selector: 'ngx-slider-tooltip-wrapper',
  templateUrl: './tooltip-wrapper.component.html',
  styleUrls: ['./tooltip-wrapper.component.scss'],
  imports: [NgTemplateOutlet]
})
export class TooltipWrapperComponent {
  @Input()
  template?: TemplateRef<any>;

  @Input()
  tooltip?: string;

  @Input()
  placement?: string;

  @Input()
  content?: string;
}
