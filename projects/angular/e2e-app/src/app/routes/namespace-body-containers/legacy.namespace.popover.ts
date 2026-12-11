import { Component } from '@angular/core';
import { NgbPopover, NgbPopoverConfig } from '@ng-bootstrap/ng-bootstrap/popover';
import { DfPopoverConfig } from '@design-factory/design-factory/popover';

@Component({
  template: `
    <ng-template #popContent>
      <p class="mb-3">Vivamus sagittis lacus vel augue laoreet rutrum faucibus.</p>
      <p class="mb-0">
        <a href="javascript:void(0);">Learn more</a>
      </p>
    </ng-template>
    <button
      type="button"
      class="btn btn-outline-neutral me-2"
      [ngbPopover]="popContent"
      popoverTitle="Pop title"
      container="body"
      popoverClass="design-factory-v2"
    >
      Open popover
    </button>
  `,
  imports: [NgbPopover],
  providers: [
    {
      provide: NgbPopoverConfig,
      // eslint-disable-next-line @typescript-eslint/no-deprecated
      useClass: DfPopoverConfig
    }
  ]
})
export class LegacyNamespacePopover {}
