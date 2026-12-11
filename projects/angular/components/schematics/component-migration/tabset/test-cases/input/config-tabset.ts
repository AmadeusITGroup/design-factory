import { inject } from '@angular/core';
import { NgbNavConfig } from '@ng-bootstrap/ng-bootstrap';

export class TabsetConfigUsage {
  private readonly config = inject(NgbNavConfig);

  constructor(config: NgbNavConfig) {
    config.animation = false;
    this.config.destroyOnHide = false;
  }
}
