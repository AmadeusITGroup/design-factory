import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { CompactDemoComponent, DemoComponent } from '@design-factory/df-portal-common/components/demo';
import type { DemoLayout } from '@design-factory/df-portal-common/components/demo';
/* FILE-IMPORTS */

@Component({
  /* SELECTOR */
  imports: [/* COMPONENT-IMPORTS */ DemoComponent, CompactDemoComponent, NgTemplateOutlet],
  host: {
    class: 'd-block position-relative df-demo-section'
  },
  template: `
    <ng-template #demoContent>
      <!-- TAG -->
    </ng-template>

    @if (layout() === 'compact') {
      <df-portal-common-demo-compact [files]="files" [mainImport]="mainImport" [componentName]="componentName">
        <ng-container [ngTemplateOutlet]="demoContent" />
      </df-portal-common-demo-compact>
    } @else {
      <df-portal-common-demo
        class="d-block mt-9"
        [title]="title()"
        [files]="files"
        [mainImport]="mainImport"
        [componentName]="componentName"
      >
        <ng-container [ngTemplateOutlet]="demoContent" />
      </df-portal-common-demo>
    }
  `
})
export class DemoTemplateComponent {
  readonly title = input('/* TITLE */');
  readonly layout = input<DemoLayout>('default');
  readonly files = [/* FILES */];
  readonly mainImport: { name?: string; path: string; tag: string } = {/* MAIN-IMPORT */} as {
    name?: string;
    path: string;
    tag: string;
  };
  readonly componentName = '/* COMPONENT-NAME */';
}
