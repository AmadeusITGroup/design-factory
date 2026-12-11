import { Component, signal } from '@angular/core';
import { DfScrollSpy, DfScrollSpyFragment, DfScrollSpyItem, DfScrollSpyMenu } from '@design-factory/angular/scrollspy';
import { DfSeparator } from '@design-factory/angular/separator';
import { SCROLLSPY_BODY } from './scrollspy.demo';

/**
 * Exercises the `active` model input: the container scrolls to the given fragment on
 * initialisation, without any user interaction.
 */
@Component({
  template: `
    <div class="scrollspy-demo">
      <df-scrollspy-menu [scrollSpy]="spy" aria-label="On this page">
        <df-scrollspy-item fragment="nested-1">Item 1</df-scrollspy-item>
        <df-scrollspy-item fragment="nested-2">Item 2</df-scrollspy-item>
        <df-scrollspy-item fragment="nested-3">Item 3</df-scrollspy-item>
      </df-scrollspy-menu>

      <df-separator orientation="vertical" style="margin-inline: 1rem" />

      <div>
        <output data-testid="scrollspy-active-value">{{ active() }}</output>
        <button type="button" data-testid="scrollspy-set-item-2" (click)="active.set('nested-2')">
          Activate Item 2
        </button>
        <div dfScrollSpy #spy="dfScrollSpy" rootMargin="16px" [(active)]="active" class="scrollspy-content">
          <h4 dfScrollSpyFragment="nested-1">Item 1</h4>
          <p>{{ BODY }}</p>
          <h4 dfScrollSpyFragment="nested-2">Item 2</h4>
          <p>{{ BODY }}</p>
          <h4 dfScrollSpyFragment="nested-3">Item 3</h4>
          <p>{{ BODY }}</p>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./scrollspy.demo.scss'],
  imports: [DfScrollSpy, DfScrollSpyItem, DfScrollSpyFragment, DfScrollSpyMenu, DfSeparator]
})
export class ScrollspyInitialFragment {
  readonly active = signal('nested-3');
  readonly BODY = SCROLLSPY_BODY;
}
