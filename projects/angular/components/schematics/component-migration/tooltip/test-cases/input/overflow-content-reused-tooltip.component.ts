import { UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { DfTooltipTruncateDirective } from '@design-factory/design-factory/tooltip';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'app-overflow-content-reused-tooltip',
  template: `
    <span ngbTooltip="Fare family" dfTooltipTruncate>Fare family</span>
    <span ngbTooltip="{{fareFamily}} - {{fareCode}}" dfTooltipTruncate>{{ fareFamily + ' -   ' + fareCode }}</span>
    <span [ngbTooltip]="fareFamily" dfTooltipTruncate>{{ fareFamily }}</span>
    <span [ngbTooltip]="fareFamily + ' - ' + fareCode" dfTooltipTruncate>
      {{ fareFamily }}  -
      {{ fareCode }}
    </span>
    <span [ngbTooltip]=" 'abc' |uppercase" dfTooltipTruncate>{{  "abc" | uppercase }}</span>
    <span ngbTooltip="Fare family" i18n-ngbTooltip="@@fareFamily" dfTooltipTruncate i18n>Fare family</span>
    <span ngbTooltip="Fare family" i18n-ngbTooltip="@@mismatchedFareFamily" dfTooltipTruncate>Fare family</span>
    <span ngbTooltip="Truncated tooltip" dfTooltipTruncate>Truncated</span>
  `,
  imports: [NgbTooltip, DfTooltipTruncateDirective, UpperCasePipe]
})
export class OverflowContentReusedTooltipComponent {
  fareFamily = 'Economy';
  fareCode = 'ECO';
}
