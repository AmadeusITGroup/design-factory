import { Component, input } from '@angular/core';
import { GuidelinesComponent } from '@design-factory/df-portal-common/components/guidelines';

@Component({
  selector: 'df-md-warning',
  imports: [GuidelinesComponent],
  host: {
    class: 'mb-5'
  },
  template: `
    <df-portal-common-guidelines [type]="'warning'" [title]="title()" [image]="image()" [image-alt]="imageAlt()">
      <div class="h3"><span class="fa-solid fa-exclamation-triangle me-3"></span>Warning</div>
      <ng-content />
    </df-portal-common-guidelines>
  `,
  styles: [
    `
      span.fa-exclamation-triangle {
        color: var(--df-color-icon-warning-foreground);
      }
    `
  ]
})
export class MdWarningComponent {
  readonly title = input('');
  readonly image = input('');
  readonly imageAlt = input('', { alias: 'image-alt' });
}
