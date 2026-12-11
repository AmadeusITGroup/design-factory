import { Component } from '@angular/core';
import { DfScrollSpy, DfScrollSpyFragment, DfScrollSpyItem, DfScrollSpyMenu } from '@design-factory/angular/scrollspy';
import { DfSeparator } from '@design-factory/angular/separator';
import { SCROLLSPY_BODY } from './scrollspy.demo';

/**
 * Exercises the `nested` input: nested entries are indented under their top level one, and activation
 * stays an exact match on the active fragment - a top level entry is not highlighted while one of the
 * entries below it is active.
 */
@Component({
  template: `
    <div class="scrollspy-demo">
      <df-scrollspy-menu [scrollSpy]="spy" aria-label="On this page">
        <df-scrollspy-item fragment="group-1">Group 1</df-scrollspy-item>
        <df-scrollspy-item fragment="child-1-1" nested>Child 1-1</df-scrollspy-item>
        <df-scrollspy-item fragment="child-1-2" nested>Child 1-2</df-scrollspy-item>
        <df-scrollspy-item fragment="group-2">Group 2</df-scrollspy-item>
        <df-scrollspy-item fragment="child-2-1" nested>Child 2-1</df-scrollspy-item>
      </df-scrollspy-menu>

      <df-separator orientation="vertical" style="margin-inline: 1rem" />

      <div dfScrollSpy #spy="dfScrollSpy" rootMargin="16px" class="scrollspy-content">
        <h4 dfScrollSpyFragment="group-1">Group 1</h4>
        <p>{{ BODY }}</p>
        <h5 dfScrollSpyFragment="child-1-1">Child 1-1</h5>
        <p>{{ BODY }}</p>
        <h5 dfScrollSpyFragment="child-1-2">Child 1-2</h5>
        <p>{{ BODY }}</p>
        <h4 dfScrollSpyFragment="group-2">Group 2</h4>
        <p>{{ BODY }}</p>
        <h5 dfScrollSpyFragment="child-2-1">Child 2-1</h5>
        <p>{{ BODY }}</p>
      </div>
    </div>
  `,
  styleUrls: ['./scrollspy.demo.scss'],
  imports: [DfScrollSpy, DfScrollSpyItem, DfScrollSpyFragment, DfScrollSpyMenu, DfSeparator]
})
export class ScrollspyHierarchy {
  readonly BODY = SCROLLSPY_BODY;
}
