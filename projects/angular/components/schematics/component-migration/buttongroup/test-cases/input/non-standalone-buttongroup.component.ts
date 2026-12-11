import { Component } from '@angular/core';

@Component({
  selector: 'app-non-standalone-buttongroup',
  template: `
    <div class="btn-group" aria-label="Module actions">
      <button dfButton appearance="outline">One</button>
      <button dfButton appearance="outline">Two</button>
    </div>
  `,
  standalone: false
})
export class NonStandaloneButtongroupComponent {}
