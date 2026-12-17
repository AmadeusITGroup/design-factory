import { Component } from '@angular/core';

@Component({
  selector: 'app-skip-links-list-group',
  template: `
    <div class="df-skip-links position-fixed">
      <div class="df-skip-links-wrap list-group list-group-flush">
        <a class="list-group-item list-group-item-action" href="#main">Skip to main</a>
      </div>
    </div>
  `
})
export class SkipLinksListGroupComponent {}
