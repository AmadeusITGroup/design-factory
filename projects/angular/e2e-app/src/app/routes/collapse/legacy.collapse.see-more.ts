import { Component, signal } from '@angular/core';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';

@Component({
  imports: [NgbCollapse],
  template: `
    <div id="collapse-example" class="p-3" style="max-width: 600px">
      Amadeus Selling Platform Connect is the next-generation booking and fulfillment for travel agencies.
      <div aria-live="polite">
        <div [ngbCollapse]="isCollapsed()" id="collapse-see-more">
          This new platform has been built with our customers, for our customers, following thousands of hours of
          in-depth user research.
        </div>
      </div>
      <button
        type="button"
        class="df-collapse mt-3"
        (click)="isCollapsed.set(!isCollapsed())"
        [attr.aria-expanded]="!isCollapsed()"
        aria-controls="collapse-see-more"
      >
        {{ isCollapsed() ? 'Show more' : 'Show less' }}
      </button>
    </div>
  `
})
export class LegacyCollapseSeeMore {
  readonly isCollapsed = signal(true);
}
