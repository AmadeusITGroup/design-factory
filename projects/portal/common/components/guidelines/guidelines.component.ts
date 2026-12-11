import { Component, input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'df-portal-common-guidelines',
  template: `
    @if (title()) {
      <div class="h3">{{ title() }}</div>
    }
    @if (image()) {
      <div class="bg-secondary-subtle d-flex flex-column align-items-center">
        <img class="img-fluid" [src]="image()" [alt]="imageAlt()" loading="lazy" />
      </div>
    }
    <div class="guideline-callout guideline-callout-{{ type() }}">
      <ng-content />
    </div>
  `,
  styles: [
    `
      /* Preserve the Do/Don't callouts on /components/button/guidelines without Bootstrap alerts. */
      df-portal-common-guidelines .guideline-callout {
        padding: calc((3rem - var(--df-typo-sizing-default)) / 2) 1.25rem;
        color: var(--df-color-inert-neutral-main-foreground);
        background-color: var(--df-guideline-callout-background);
        border-top: 4px solid var(--df-guideline-callout-border);
        border-radius: 0 0 var(--df-borderRadius-main-small) var(--df-borderRadius-main-small);
      }

      df-portal-common-guidelines .guideline-callout-success {
        --df-guideline-callout-background: var(--df-color-success-subtle-background);
        --df-guideline-callout-border: var(--df-color-success-alt-default-border);
      }

      df-portal-common-guidelines .guideline-callout-danger {
        --df-guideline-callout-background: var(--df-color-danger-subtle-background);
        --df-guideline-callout-border: var(--df-color-danger-alt-default-border);
      }

      df-portal-common-guidelines .guideline-callout-warning {
        --df-guideline-callout-background: var(--df-color-warning-subtle-background);
        --df-guideline-callout-border: var(--df-color-warning-alt-default-border);
      }

      df-portal-common-guidelines .guideline-callout ul:last-child {
        margin-bottom: 0;
      }
    `
  ],
  encapsulation: ViewEncapsulation.None
})
export class GuidelinesComponent {
  readonly type = input('success' as 'success' | 'danger' | 'warning');
  readonly title = input('');
  readonly image = input('');
  readonly imageAlt = input('', { alias: 'image-alt' });
}
