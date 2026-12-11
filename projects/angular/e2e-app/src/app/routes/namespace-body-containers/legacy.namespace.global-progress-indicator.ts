import { Component, inject } from '@angular/core';
import { DfProgressIndicatorService } from '@design-factory/design-factory/progressindicator';

@Component({
  template: `
    <div class="pb-12">
      <button type="button" class="btn btn-primary" (click)="openGlobalIndicator()">Open global indicator</button>
    </div>
  `
})
export class LegacyNamespaceGlobalProgressIndicator {
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  private readonly progressIndicatorService = inject(DfProgressIndicatorService);

  openGlobalIndicator() {
    const ref = this.progressIndicatorService.open(undefined, {
      containerClass: 'design-factory-v2',
      backdropClass: 'design-factory-v2'
    });
    setTimeout(() => {
      this.progressIndicatorService.close(ref);
    }, 5_000);
  }
}
