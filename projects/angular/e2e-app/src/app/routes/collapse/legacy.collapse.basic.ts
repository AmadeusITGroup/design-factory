import { Component, signal } from '@angular/core';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';

@Component({
  imports: [NgbCollapse],
  template: `
    <div id="collapse-example" class="p-3" style="max-width: 600px">
      <p class="mb-0">
        Amadeus Selling Platform Connect is the next-generation booking and fulfillment for travel agencies.
        <br />
        <button
          type="button"
          class="df-collapse mt-5"
          (click)="isCollapsed.set(!isCollapsed())"
          [attr.aria-expanded]="!isCollapsed()"
          aria-controls="collapse-basic"
        >
          {{ isCollapsed() ? 'Expand' : 'Collapse' }}
          <span
            [class.fa-chevron-down]="isCollapsed()"
            [class.fa-chevron-up]="!isCollapsed()"
            class="fa-light"
            aria-hidden="true"
          ></span>
        </button>
      </p>
      <div [ngbCollapse]="isCollapsed()" id="collapse-basic" class="mt-5">
        This new platform has been built with our customers, for our customers, following thousands of hours of in-depth
        user research.
      </div>
    </div>
  `
})
export class LegacyCollapseBasic {
  readonly isCollapsed = signal(true);
}
