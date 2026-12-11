import { Component } from '@angular/core';

@Component({
  selector: 'app-non-standalone-buttongroup',
  template: `
    <!-- TODO(df-migration buttongroup.review): This button group was migrated automatically. Verify behavior and visual appearance. -->
    <df-button-group aria-label="Module actions">
      <button dfButton>One</button>
      <button dfButton>Two</button>
    </df-button-group>
  `,
  standalone: false
})
export class NonStandaloneButtongroupComponent {}
