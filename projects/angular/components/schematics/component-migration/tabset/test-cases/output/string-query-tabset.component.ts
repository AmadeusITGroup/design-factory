import { DfTab, DfTabContent, DfTabSet } from '@design-factory/angular/tabset';
import { Component, ElementRef, viewChild, ViewChild } from '@angular/core';

@Component({
  selector: 'app-string-query-tabset',
  template: `
    <df-tabset #nav aria-label="String queries">
      <df-tab id="one" label="One">
        <ng-template dfTabContent>Content</ng-template>
      </df-tab>
    </df-tabset>

    <df-tabset #required aria-label="Required query">
      <df-tab id="two" label="Two">
        <ng-template dfTabContent>Content</ng-template>
      </df-tab>
    </df-tabset>

    <df-tabset aria-label="Not queried">
      <df-tab id="three" label="Three">
        <ng-template dfTabContent>Content</ng-template>
      </df-tab>
    </df-tabset>
  `,
  imports: [DfTab, DfTabContent, DfTabSet]
})
export class StringQueryTabsetComponent {
  signalNav = viewChild('nav', { read: ElementRef });
  requiredNav = viewChild.required('required', { read: ElementRef });

  @ViewChild('nav', { read: ElementRef }) decoratorNav?: ElementRef;
}
