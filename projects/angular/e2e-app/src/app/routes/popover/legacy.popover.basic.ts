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
    <ng-template #content>
      <p class="mb-3">Popover content with several words.</p>
      <p class="mb-0">Additional content.</p>
    </ng-template>

    <div
      class="d-flex flex-wrap align-items-center justify-content-center gap-3 p-7"
      style="min-height: 400px; min-width: 750px;"
    >
      <button
        type="button"
        class="btn btn-outline-primary"
        [ngbPopover]="content"
        placement="top"
        popoverTitle="Popover top"
      >
        Top
      </button>
      <button
        type="button"
        class="btn btn-outline-primary"
        [ngbPopover]="content"
        placement="bottom"
        popoverTitle="Popover bottom"
      >
        Bottom
      </button>
      <button
        type="button"
        class="btn btn-outline-primary"
        [ngbPopover]="content"
        placement="left"
        popoverTitle="Popover left"
      >
        Left
      </button>
      <button
        type="button"
        class="btn btn-outline-primary"
        [ngbPopover]="content"
        placement="right"
        popoverTitle="Popover right"
      >
        Right
      </button>
      <button
        type="button"
        class="btn btn-outline-primary"
        [ngbPopover]="content"
        popoverTitle="Popover small"
        popoverClass="popover-sm"
      >
        Small
      </button>
      <button
        type="button"
        class="btn btn-outline-primary"
        [ngbPopover]="content"
        popoverTitle="Popover large"
        popoverClass="popover-lg"
      >
        Large
      </button>
    </div>
  `
})
export class LegacyPopoverBasic {}
