import { Component, input, numberAttribute } from '@angular/core';
import { CompactDemoComponent, DemoComponent } from '@design-factory/df-portal-common/components/demo';
import type { DemoLayout } from '@design-factory/df-portal-common/components/demo';
import { MdIframeComponent } from '@design-factory/df-portal-common/tags/df-md-iframe';

@Component({
  /* SELECTOR */
  imports: [DemoComponent, CompactDemoComponent, MdIframeComponent],
  host: {
    class: 'd-block position-relative df-demo-section'
  },
  template: `
    @if (layout() === 'compact') {
      <df-portal-common-demo-compact
        [files]="files"
        [url]="url()"
        [mainImport]="mainImport"
        [componentName]="componentName"
      >
        <div class="mx-auto w-100" [style.max-width.px]="viewportwidth()">
          <df-md-iframe [url]="url()" [title]="title()" [height]="height()" />
        </div>
      </df-portal-common-demo-compact>
    } @else {
      <df-portal-common-demo
        class="d-block mt-9"
        [title]="title()"
        [files]="files"
        [mainImport]="mainImport"
        [componentName]="componentName"
        [url]="url()"
      >
        <div class="mx-auto w-100" [style.max-width.px]="viewportwidth()">
          <df-md-iframe [url]="url()" [title]="title()" [height]="height()" />
        </div>
      </df-portal-common-demo>
    }
  `
})
export class DemoTemplateComponent {
  readonly url = input.required<string>();
  readonly height = input<string | undefined>(undefined);
  readonly viewportwidth = input<number | undefined>(undefined, { transform: numberAttribute });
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
