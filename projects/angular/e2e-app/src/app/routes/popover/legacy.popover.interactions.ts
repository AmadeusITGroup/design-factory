import { Component } from '@angular/core';
import { NgbPopover, NgbPopoverConfig } from '@ng-bootstrap/ng-bootstrap/popover';
import { DfPopoverConfig } from '@design-factory/design-factory/popover';

@Component({
  imports: [NgbPopover],
  providers: [
    {
      provide: NgbPopoverConfig,
      // eslint-disable-next-line @typescript-eslint/no-deprecated
      useClass: DfPopoverConfig
    }
  ],
  template: `
    <div class="d-flex justify-content-center align-items-center gap-3" style="min-height: 250px; min-width: 750px;">
      <button type="button" class="btn btn-outline-primary">Before</button>
      <button type="button" class="btn btn-outline-primary" ngbPopover="Popover content" popoverTitle="Popover title">
        Open popover
      </button>
      <button type="button" class="btn btn-outline-primary">After</button>
    </div>
  `
})
export class LegacyPopoverInteractions {}
