import { Component } from '@angular/core';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';

@Component({
  imports: [NgbCollapse],
  template: `
    <div id="collapse-example" class="p-3" style="max-width: 600px">
      <button class="btn btn-outline-primary" type="button">Before</button>
      <p>
        Amadeus Selling Platform Connect is the next-generation booking and fulfillment for travel agencies.
        <br />
        <button
          type="button"
          class="df-collapse mt-5"
          [attr.aria-expanded]="false"
          aria-controls="collapse-disabled"
          disabled
        >
          See more
        </button>
      </p>
      <div [ngbCollapse]="true" id="collapse-disabled" class="mt-5">
        This new platform has been built with our customers, for our customers, following thousands of hours of in-depth
        user research.
      </div>
      <button class="btn btn-outline-primary" type="button">After</button>
    </div>
  `
})
export class LegacyCollapseDisabled {}
