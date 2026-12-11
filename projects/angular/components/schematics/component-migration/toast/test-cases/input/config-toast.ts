import { inject } from '@angular/core';
import { NgbToastConfig } from '@ng-bootstrap/ng-bootstrap/toast';

export class ToastConfigUsage {
  private readonly config = inject(NgbToastConfig);

  constructor() {
    this.config.autohide = false;
    this.config.delay = 3000;
  }
}
