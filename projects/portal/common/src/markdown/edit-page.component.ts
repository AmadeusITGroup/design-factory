import { Component, computed, inject, InjectionToken } from '@angular/core';
import { DfSeparator } from '@design-factory/angular/separator';
import { routerUrl } from '../router-utils';

export const EDIT_URL = new InjectionToken<string>('EDIT_URL');

@Component({
  selector: 'df-portal-common-edit-page',
  imports: [DfSeparator],
  template: `<df-separator class="mt-6 mb-6 me-7" />
    <div class="mb-6">
      <a [target]="'_blank'" [href]="url()">Edit this page</a>
    </div>`
})
export class EditPageComponent {
  readonly editUrl = inject(EDIT_URL);
  readonly routerUrl = routerUrl();
  readonly url = computed(() => `${this.editUrl}${this.routerUrl().replace(/#.*$/, '')}.md`);
}
