import { inject } from '@angular/core';
// TODO(df-migration accordion.config): [human] Legacy NgbAccordionConfig is not supported anymore. Review this configuration and migrate supported defaults to provideDfAccordionConfig().
import { NgbAccordionConfig } from '@ng-bootstrap/ng-bootstrap';

export class AccordionConfigUsage {
  private readonly config = inject(NgbAccordionConfig);

  constructor(config: NgbAccordionConfig) {
    config.animation = false;
    this.config.closeOthers = true;
  }
}
