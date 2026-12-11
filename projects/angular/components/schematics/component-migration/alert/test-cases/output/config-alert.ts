import { inject } from '@angular/core';
// TODO(df-migration alert.config): [human] Legacy NgbAlertConfig is not supported anymore. Review this configuration and migrate supported defaults to provideDfAlertConfig().
import { NgbAlertConfig } from '@ng-bootstrap/ng-bootstrap';

export class AlertConfigUsage {
  private readonly config = inject(NgbAlertConfig);

  constructor(config: NgbAlertConfig) {
    config.animation = false;
    this.config.dismissible = false;
  }
}
