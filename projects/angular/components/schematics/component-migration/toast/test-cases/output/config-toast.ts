import { inject } from '@angular/core';
// TODO(df-migration toast.config): [human] Legacy NgbToastConfig is not supported anymore. Migrate animation to provideDfToastConfig(); set autoHide, delay and ariaLive on each df-toast.
import { NgbToastConfig } from '@ng-bootstrap/ng-bootstrap/toast';

export class ToastConfigUsage {
  private readonly config = inject(NgbToastConfig);

  constructor() {
    this.config.autohide = false;
    this.config.delay = 3000;
  }
}
