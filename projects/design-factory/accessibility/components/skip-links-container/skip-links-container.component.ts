import { Component } from '@angular/core';

@Component({
  selector: 'df-skip-links-container',
  templateUrl: './skip-links-container.component.html',
  styles: `
    .df-skip-links {
      top: 1.25rem;
      inset-inline-start: 0.625rem;
      z-index: 10000;

      .df-skip-links-wrap {
        min-width: 12.5rem;
      }
    }
  `
})
export class SkipLinksContainerComponent {}
