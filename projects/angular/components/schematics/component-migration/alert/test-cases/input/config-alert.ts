import { inject } from '@angular/core';
import { NgbAlertConfig } from '@ng-bootstrap/ng-bootstrap';

export class AlertConfigUsage {
  private readonly config = inject(NgbAlertConfig);

  constructor(config: NgbAlertConfig) {
    config.animation = false;
    this.config.dismissible = false;
  }
}
