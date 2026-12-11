import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfTooltip } from '@design-factory/angular/tooltip';

@Component({
  selector: 'df-demo-tooltip-basic',
  templateUrl: './tooltip-basic.html',
  imports: [DfButton, DfTooltip]
})
export class DfDemoTooltipBasic {}
