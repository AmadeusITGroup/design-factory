import { Component } from '@angular/core';

@Component({
  selector: 'app-legacy-icon-sizes',
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 12px;
    }

    .sm {
      font-size: var(--df-icons-sizing-small);
    }

    .md {
      font-size: var(--df-icons-sizing-default);
    }

    .lg {
      font-size: var(--df-icons-sizing-large);
    }
  `,
  template: `
    <span aria-hidden="true" class="fa-light fa-plane sm"></span>
    <span aria-hidden="true" class="fa-light fa-plane md"></span>
    <span aria-hidden="true" class="fa-light fa-plane lg"></span>
  `
})
export class LegacyIconSizes {}
