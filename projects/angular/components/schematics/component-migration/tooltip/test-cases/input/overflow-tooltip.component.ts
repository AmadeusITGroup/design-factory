import { Component } from '@angular/core';
import { DfTooltipTruncateDirective } from '@design-factory/design-factory/tooltip';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'app-overflow-tooltip',
  template: `
    <span ngbTooltip="Overflowing text" dfTooltipTruncate i18n-ngbTooltip="@@overflowText">Overflowing text</span>
    <span [ngbTooltip]="dynamicOverflowText" dfTooltipTruncate="x" placement="left auto">Dynamic overflow</span>
    <span ngbTooltip="Small overflow" dfTooltipTruncate="y" tooltipClass="tooltip-inner-sm">Small overflow</span>
    <span ngbTooltip="Animated overflow" dfTooltipTruncate [animation]="false" openDelay="300" [closeDelay]="0">Animated overflow</span>
    <span ngbTooltip="Disabled overflow" dfTooltipTruncate [disableTooltip]="disabled">Disabled overflow</span>
    <button ngbTooltip="Plain tooltip alongside overflow">Plain</button>
  `,
  imports: [NgbTooltip, DfTooltipTruncateDirective]
})
export class OverflowTooltipComponent {
  dynamicOverflowText = 'Dynamic overflow text';
  disabled = false;
}
