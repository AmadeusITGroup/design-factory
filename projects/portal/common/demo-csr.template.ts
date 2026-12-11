import { isPlatformBrowser, NgTemplateOutlet } from '@angular/common';
import { Component, inject, input, PLATFORM_ID } from '@angular/core';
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
        @if (isBrowser) {
          <ng-container [ngTemplateOutlet]="demoContent" />
        } @else {
          <div style="height: {{ +height() }}px" class="w-100 d-flex justify-content-center align-items-center">
            <div class="spinner-border text-dark-primary" role="status">
              <span class="visually-hidden">Loading...</span>
            </div>
          </div>
        }
      </df-portal-common-demo-compact>
    } @else {
      <df-portal-common-demo
        class="d-block mt-9"
        [title]="title()"
        [files]="files"
        [mainImport]="mainImport"
        [componentName]="componentName"
      >
        @if (isBrowser) {
          <ng-container [ngTemplateOutlet]="demoContent" />
        } @else {
          <div style="height: {{ +height() }}px" class="w-100 d-flex justify-content-center align-items-center">
            <div class="spinner-border text-dark-primary" role="status">
              <span class="visually-hidden">Loading...</span>
            </div>
          </div>
        }
      </df-portal-common-demo>
    }
  `
})
export class DemoTemplateComponent {
  readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly height = input.required<string | number>();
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
