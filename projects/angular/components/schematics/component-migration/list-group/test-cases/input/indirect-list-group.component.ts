import { Component } from '@angular/core';

const SHARED_IMPORTS = [] as const;

@Component({
  selector: 'app-indirect-list-group',
  template: `
    <ul class="list-group">
      <li class="list-group-item">Static</li>
    </ul>
  `,
  imports: SHARED_IMPORTS
})
export class IndirectListGroupComponent {}
