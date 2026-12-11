import { Component, computed, input } from '@angular/core';
import { type FrontmatterMetadata } from '@design-factory/df-portal-common';
import { MdCardComponent } from '@design-factory/df-portal-common/tags/df-md-card';
import { getA2uiPages } from '../model/a2ui.list';

/** Lists the A2UI catalog pages of one category, mirroring the components overview. */
@Component({
  selector: 'df-demo-a2ui-component-category',
  imports: [MdCardComponent],
  template: `
    <div class="row row-cols-1 row-cols-sm-2 row-cols-xl-3 row-cols-xxl-4 g-6 mb-6">
      @for (component of components(); track component.route) {
        <df-md-card [link]="component.route" />
      }
    </div>
  `
})
export class DfA2uiComponentCategory {
  readonly category = input.required<NonNullable<FrontmatterMetadata['category']>>();

  protected readonly components = computed(
    () => getA2uiPages().groups.find((group) => group.id === this.category())?.children ?? []
  );
}
