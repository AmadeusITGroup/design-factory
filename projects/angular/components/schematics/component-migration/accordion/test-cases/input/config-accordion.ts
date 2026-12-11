import { inject } from '@angular/core';
import { NgbAccordionConfig } from '@ng-bootstrap/ng-bootstrap';

export class AccordionConfigUsage {
  private readonly config = inject(NgbAccordionConfig);

  constructor(config: NgbAccordionConfig) {
    config.animation = false;
    this.config.closeOthers = true;
  }
}
