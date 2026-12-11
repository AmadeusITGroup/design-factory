import { inject } from '@angular/core';
// TODO(df-migration tooltip.config): [human] Legacy NgbTooltipConfig is not supported anymore. Review this configuration and migrate supported defaults to provideDfTooltipConfig().
import { NgbTooltipConfig } from '@ng-bootstrap/ng-bootstrap';

export class TooltipConfigUsage {
  private readonly config = inject(NgbTooltipConfig);

  constructor(config: NgbTooltipConfig) {
    config.animation = false;
    this.config.triggers = 'click';
  }
}
