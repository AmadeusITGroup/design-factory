import { Component } from '@angular/core';

const SHARED_IMPORTS = [];

@Component({
  selector: 'app-indirect-imports-badge',
  template: `
    <span class="badge bg-info" role="button" aria-label="Select" (click)="select()">Select</span>
  `,
  imports: SHARED_IMPORTS
})
export class IndirectImportsBadgeComponent {
  select() {}
}
