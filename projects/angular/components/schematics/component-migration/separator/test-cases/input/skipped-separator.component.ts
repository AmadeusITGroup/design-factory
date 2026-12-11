import { Component } from '@angular/core';

@Component({
  selector: 'app-skipped-separator',
  template: `
    <hr class="mt-0 mb-3 border-0" />
    <hr [class.vertical-separator]="vertical" />
    <span role="separator" aria-hidden="true"> | </span>
  `
})
export class SkippedSeparatorComponent {
  vertical = false;
}
