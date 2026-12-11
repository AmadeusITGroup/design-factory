import { inject } from '@angular/core';
import { NgbDropdownConfig } from '@ng-bootstrap/ng-bootstrap';

export class DropdownConfigUsage {
  private readonly config = inject(NgbDropdownConfig);

  constructor(config: NgbDropdownConfig) {
    config.container = 'body';
    this.config.autoClose = 'outside';
  }
}
