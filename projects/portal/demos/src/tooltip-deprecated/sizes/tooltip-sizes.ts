import { Component, ViewEncapsulation } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'df-demo-tooltip-deprecated-sizes',
  templateUrl: './tooltip-sizes.html',
  encapsulation: ViewEncapsulation.None,
  imports: [NgbTooltip]
})
export class DfdTooltipSizes {}
