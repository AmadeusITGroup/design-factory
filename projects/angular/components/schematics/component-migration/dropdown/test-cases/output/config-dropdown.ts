import { inject } from '@angular/core';
// TODO(df-migration dropdown.config): [human] Legacy NgbDropdownConfig is not supported anymore. DfDropdown has no provideDfDropdownConfig() equivalent yet; review this configuration manually.
import { NgbDropdownConfig } from '@ng-bootstrap/ng-bootstrap';

export class DropdownConfigUsage {
  private readonly config = inject(NgbDropdownConfig);

  constructor(config: NgbDropdownConfig) {
    config.container = 'body';
    this.config.autoClose = 'outside';
  }
}
