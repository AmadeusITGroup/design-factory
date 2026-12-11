import { Component } from '@angular/core';
import { DfScrollSpy, DfScrollSpyFragment, DfScrollSpyItem, DfScrollSpyMenu } from '@design-factory/angular/scrollspy';
import { DfSeparator } from '@design-factory/angular/separator';
import { SCROLLSPY_BODY } from './scrollspy.demo';

@Component({
  template: `
    <div class="scrollspy-demo">
      <df-scrollspy-menu [scrollSpy]="spy" aria-label="On this page">
        <df-scrollspy-item fragment="nested-1">Item 1</df-scrollspy-item>
        <df-scrollspy-item fragment="nested-1-1">Item 1-1</df-scrollspy-item>
        <df-scrollspy-item fragment="nested-1-2">Item 1-2</df-scrollspy-item>
        <df-scrollspy-item fragment="nested-2">Item 2</df-scrollspy-item>
        <df-scrollspy-item fragment="nested-3">Item 3</df-scrollspy-item>
        <df-scrollspy-item fragment="nested-3-1">Item 3-1</df-scrollspy-item>
        <df-scrollspy-item fragment="nested-3-2">Item 3-2</df-scrollspy-item>
      </df-scrollspy-menu>

      <df-separator orientation="vertical" style="margin-inline: 1rem" />

      <div dfScrollSpy #spy="dfScrollSpy" rootMargin="16px" class="scrollspy-content">
        <h4 dfScrollSpyFragment="nested-1">Item 1</h4>
        <p>{{ BODY }}</p>
        <h5 dfScrollSpyFragment="nested-1-1">Item 1-1</h5>
        <p>{{ BODY }}</p>
        <h5 dfScrollSpyFragment="nested-1-2">Item 1-2</h5>
        <p>{{ BODY }}</p>
        <h4 dfScrollSpyFragment="nested-2">Item 2</h4>
        <p>{{ BODY }}</p>
        <h4 dfScrollSpyFragment="nested-3">Item 3</h4>
        <p>{{ BODY }}</p>
        <h5 dfScrollSpyFragment="nested-3-1">Item 3-1</h5>
        <p>{{ BODY }}</p>
        <h5 dfScrollSpyFragment="nested-3-2">Item 3-2</h5>
        <p>{{ BODY }}</p>
      </div>
    </div>
  `,
  styleUrls: ['./scrollspy.demo.scss'],
  imports: [DfScrollSpy, DfScrollSpyItem, DfScrollSpyFragment, DfScrollSpyMenu, DfSeparator]
})
export class ScrollspyBasic {
  readonly BODY = SCROLLSPY_BODY;
}
