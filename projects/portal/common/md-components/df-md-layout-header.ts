import { Component, DestroyRef, inject, TemplateRef, viewChild } from '@angular/core';
import { LayoutComponent } from '@design-factory/df-portal-common';

@Component({
  selector: 'df-md-layout-header',
  host: { ngSkipHydration: 'true' },
  template: `<ng-template><ng-content /></ng-template>`
})
export class MdLayoutHeaderComponent {
  private readonly template = viewChild(TemplateRef);
  private readonly layoutComponent = inject(LayoutComponent);

  constructor() {
    this.layoutComponent.headerTemplates.update((templates) => [...templates, this.template]);
    inject(DestroyRef).onDestroy(() => {
      this.removeTemplate();
    });
  }

  removeTemplate() {
    this.layoutComponent.headerTemplates.update((templates) => {
      templates = [...templates];
      const index = templates.indexOf(this.template);
      if (index >= 0) {
        templates.splice(index, 1);
      }
      return templates;
    });
  }
}
