import { Component, input } from '@angular/core';
import { GuidelinesComponent } from '@design-factory/df-portal-common/components/guidelines';

@Component({
  selector: 'df-md-dos',
  imports: [GuidelinesComponent],
  host: {
    class: 'mb-5'
  },
  template: `
    <df-portal-common-guidelines [type]="'success'" [title]="title()" [image]="image()" [image-alt]="imageAlt()">
      <div class="h3"><span class="fa-solid fa-check-circle me-3"></span>Do's</div>
      <ng-content />
    </df-portal-common-guidelines>
  `,
  styles: [
    `
      span.fa-check-circle {
        color: var(--df-color-success-alt-default-foreground);
      }
    `
  ]
})
export class MdDosComponent {
  readonly title = input('');
  readonly image = input('');
  readonly imageAlt = input('', { alias: 'image-alt' });
}
