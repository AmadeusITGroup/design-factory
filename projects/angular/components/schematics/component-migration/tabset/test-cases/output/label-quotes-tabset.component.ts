import { DfTab, DfTabContent, DfTabLabel, DfTabSet } from '@design-factory/angular/tabset';
import { Component } from '@angular/core';

@Component({
  selector: 'app-label-quotes-tabset',
  template: `
    <df-tabset aria-label="Label quotes">
      <df-tab id="double" label='Say "hello"'>
        <ng-template dfTabContent>Double content</ng-template>
      </df-tab>
      <df-tab id="single" label="Bob's tab">
        <ng-template dfTabContent>Single content</ng-template>
      </df-tab>
      <df-tab id="both">
        <ng-template dfTabLabel>Bob's "best" tab</ng-template>
        <ng-template dfTabContent>Both content</ng-template>
      </df-tab>
      <df-tab id="entity" label="&quot;Quoted&quot; tab">
        <ng-template dfTabContent>Entity content</ng-template>
      </df-tab>
      <df-tab id="double-expression" [label]='"Total: " + count'>
        <ng-template dfTabContent>Double expression content</ng-template>
      </df-tab>
      <df-tab id="single-expression" [label]="'Total: ' + count">
        <ng-template dfTabContent>Single expression content</ng-template>
      </df-tab>
      <df-tab id="both-expression">
        <ng-template dfTabLabel>{{ "It's " + count }}</ng-template>
        <ng-template dfTabContent>Both expression content</ng-template>
      </df-tab>
    </df-tabset>
  `,
  imports: [DfTab, DfTabContent, DfTabLabel, DfTabSet]
})
export class LabelQuotesTabsetComponent {
  count = 3;
}
