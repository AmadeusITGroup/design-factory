import { Component } from '@angular/core';
import { DfIcon } from '@design-factory/angular/icon';

@Component({
  selector: 'app-icon-sizes',
  imports: [DfIcon],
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
    <df-icon class="fa-light fa-plane sm" />
    <df-icon class="fa-light fa-plane md" />
    <df-icon class="fa-light fa-plane lg" />
  `
})
export class IconSizes {}
