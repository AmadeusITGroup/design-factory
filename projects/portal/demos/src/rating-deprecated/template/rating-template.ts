import { Component, signal } from '@angular/core';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'df-demo-rating-deprecated-template',
  templateUrl: './rating-template.html',
  styles: [
    `
      ngb-rating {
        --df-box-shadow-color: var(--df-color-chromatic2-alt-default-border);

        color: var(--df-color-chromatic2-alt-default-foreground);
        background-color: var(--df-color-chromatic2-alt-default-background);

        &:not([aria-disabled='true']):not([aria-readonly='true']):hover {
          color: var(--df-color-chromatic2-alt-hovered-foreground);
          --df-box-shadow-color: var(--df-color-chromatic2-alt-hovered-border);
        }

        &:not([aria-disabled='true']):not([aria-readonly='true']):active {
          color: var(--df-color-chromatic2-alt-pressed-foreground);
          --df-box-shadow-color: var(--df-color-chromatic2-alt-pressed-border);
        }
      }
      .rating-label {
        min-width: 1.875rem;
      }
    `
  ],
  imports: [NgbRating, DecimalPipe]
})
export class DfRatingTemplate {
  readonly currentRate = signal(3);

  ariaText(current: number, max: number): string {
    return `Rating: ${current} out of ${max} hearts`;
  }
}
