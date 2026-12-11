import { Component, inject } from '@angular/core';
import { NgbTooltip, NgbTooltipConfig } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'df-demo-tooltip-deprecated-config',
  templateUrl: './tooltip-config.html',
  providers: [NgbTooltipConfig],
  imports: [NgbTooltip]
})
export class DfdTooltipConfig {
  constructor() {
    // customize default values of tooltips used by this component tree
    const config = inject(NgbTooltipConfig);
    config.placement = 'right auto';
    config.triggers = 'click';
  }
}
