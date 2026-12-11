import { inject } from '@angular/core';
import { NgbTooltipConfig } from '@ng-bootstrap/ng-bootstrap';

export class TooltipConfigUsage {
  private readonly config = inject(NgbTooltipConfig);

  constructor(config: NgbTooltipConfig) {
    config.animation = false;
    this.config.triggers = 'click';
  }
}
