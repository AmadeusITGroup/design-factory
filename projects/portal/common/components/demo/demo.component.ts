import { Component, input, ViewEncapsulation } from '@angular/core';
import { TitleComponent } from '@design-factory/df-portal-common/components/title';
import { DemoCodeTabsComponent } from './demo-code-tabs.component';
import { DemoBase } from './demo-base';
import { DfButton } from '@design-factory/angular/button';

@Component({
  selector: 'df-portal-common-demo',
  encapsulation: ViewEncapsulation.None,
  imports: [DemoCodeTabsComponent, TitleComponent, DfButton],
  template: `
    <df-portal-common-title [title]="title()">
      @if (files().length > 0) {
        <div class="d-flex gap-2 gap-sm-3 flex-column flex-sm-row">
          <button dfButton appearance="outline" (click)="toggle()">
            <span class="fa-light fa-code" aria-hidden="true"></span>Code
          </button>
          @if (!!url()) {
            <a
              dfButton
              variant="primary"
              appearance="outline"
              href="{{ url() }}"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="fa-light fa-external-link" aria-hidden="true"></span>Open in new tab
            </a>
          }
          @if (stackblitzService.enabled()) {
            <button dfButton appearance="outline" class="ps-2 gap-1" (click)="openStackblitz()">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
                <path
                  d="M8 18.1176H14.8868L10.8359 28L24 13.8824H17.1132L21.1641 4L8 18.1176Z"
                  fill="currentColor"
                /></svg
              >Stackblitz
            </button>
          }
        </div>
      }
    </df-portal-common-title>
    <div class="df-demo-container" [class.rounded-3]="!url()" [class.border]="!url()">
      <div [class.p-7]="!url()">
        <ng-content />
      </div>
      <df-portal-common-demo-code-tabs [collapsed]="collapsed()" [files]="files()" [iframe]="!!url()" />
    </div>
  `,
  styles: `
    .df-demo-container {
      word-wrap: break-word;
    }
    .df-demo-section:has(> df-portal-common-demo):first-child df-portal-common-demo {
      margin-top: 0 !important;
    }
  `
})
export class DemoComponent extends DemoBase {
  readonly title = input.required<string>();

  protected get stackblitzTitle() {
    return this.title();
  }
}
