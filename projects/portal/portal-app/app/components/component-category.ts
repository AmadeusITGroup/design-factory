import { Component, computed, input } from '@angular/core';
import { type FrontmatterMetadata } from '@design-factory/df-portal-common';
import { MdCardComponent } from '@design-factory/df-portal-common/tags/df-md-card';
import { getComponents } from './model/components.list';

@Component({
  selector: 'df-demo-component-category',
  imports: [MdCardComponent],
  template: `
    <div class="row row-cols-1 row-cols-sm-2 row-cols-xl-3 row-cols-xxl-4 g-6 mb-6">
      @for (component of components(); track component.route) {
        <df-md-card [link]="component.route" />
      }
    </div>
  `
})
export class ComponentCategory {
  readonly category = input.required<NonNullable<FrontmatterMetadata['category']>>();

  private readonly components = computed(() =>
    getComponents()
      .filter((component) => component.category === this.category() && !component.route.endsWith('-deprecated'))
      .sort((a, b) => a.title.localeCompare(b.title))
  );
}
