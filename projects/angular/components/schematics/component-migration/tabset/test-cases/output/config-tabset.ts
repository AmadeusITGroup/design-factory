import { inject } from '@angular/core';
// TODO(df-migration tabset.config): [human] Legacy NgbNavConfig is not supported anymore. Review this configuration and migrate the animation default to provideDfTabSetConfig({ animated }).
import { NgbNavConfig } from '@ng-bootstrap/ng-bootstrap';

export class TabsetConfigUsage {
  private readonly config = inject(NgbNavConfig);

  constructor(config: NgbNavConfig) {
    config.animation = false;
    this.config.destroyOnHide = false;
  }
}
