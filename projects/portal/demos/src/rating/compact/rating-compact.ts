import { Component } from '@angular/core';
import { DfIcon } from '@design-factory/angular/icon';

@Component({
  selector: 'df-demo-rating-compact',
  imports: [DfIcon],
  styles: `
    .rating-summary {
      display: inline-flex;
      align-items: center;
      gap: var(--df-spacing-2);
      color: var(--df-color-neutral-alt-default-foreground);
      font-size: var(--df-typo-sizing-default);
      font-weight: var(--df-typo-weight-medium);
      line-height: 1.5;

      df-icon {
        line-height: 1;
      }
    }
  `,
  template: `
    <span class="rating-summary" role="img" aria-label="Rating: 4.3 out of 5">
      <df-icon class="fa-solid fa-star" />
      4.3
    </span>
  `
})
export class DfDemoRatingCompact {}
