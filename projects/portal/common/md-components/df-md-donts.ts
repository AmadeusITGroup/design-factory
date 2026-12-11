import { Component, input } from '@angular/core';
import { GuidelinesComponent } from '@design-factory/df-portal-common/components/guidelines';

@Component({
  selector: 'df-md-donts',
  imports: [GuidelinesComponent],
  host: {
    class: 'mb-5'
  },
  template: `
    <df-portal-common-guidelines [type]="'danger'" [title]="title()" [image]="image()" [image-alt]="imageAlt()">
      <div class="h3"><span class="fa-solid fa-minus-circle me-3"></span>Don'ts</div>
      <ng-content />
    </df-portal-common-guidelines>
  `,
  styles: [
    `
      span.fa-minus-circle {
        color: var(--df-color-danger-alt-default-foreground);
      }
    `
  ]
})
export class MdDontsComponent {
  readonly title = input('');
  readonly image = input('');
  readonly imageAlt = input('', { alias: 'image-alt' });
}
