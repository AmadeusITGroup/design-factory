import { Component, ViewEncapsulation } from '@angular/core';
import { DemoCodeTabsComponent } from './demo-code-tabs.component';
import { DemoBase } from './demo-base';
import { DfButton } from '@design-factory/angular/button';

@Component({
  selector: 'df-portal-common-demo-compact',
  encapsulation: ViewEncapsulation.None,
  imports: [DemoCodeTabsComponent, DfButton],
  template: `
    <div class="df-demo-container border" [class.rounded-3]="!url()" [class.border]="!url()">
      <div [class.p-5]="!url()">
        @if (files().length > 0) {
          <div class="d-flex justify-content-end gap-4 mb-4">
            <button dfButton appearance="outline" size="sm" (click)="toggle()">
              <span class="fa-light fa-code" aria-hidden="true"></span>Code
            </button>
            @if (!!url()) {
              <a dfButton appearance="outline" size="sm" href="{{ url() }}" target="_blank" rel="noopener noreferrer">
                <span class="fa-light fa-external-link" aria-hidden="true"></span>Open in new tab
              </a>
            }
            @if (stackblitzService.enabled() && mainImport()) {
              <button dfButton appearance="outline" size="sm" class="ps-2 gap-1" (click)="openStackblitz()">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 32 32" aria-hidden="true">
                  <path
                    d="M8 18.1176H14.8868L10.8359 28L24 13.8824H17.1132L21.1641 4L8 18.1176Z"
                    fill="currentColor"
                  /></svg
                >Stackblitz
              </button>
            }
          </div>
        }
        <ng-content />
      </div>
      <df-portal-common-demo-code-tabs [collapsed]="collapsed()" [files]="files()" [iframe]="!!url()" />
    </div>
  `,
  styles: `
    .df-demo-container {
      word-wrap: break-word;
    }
  `
})
export class CompactDemoComponent extends DemoBase {
  protected get stackblitzTitle() {
    return this.componentName();
  }
}
