import { Component, signal } from '@angular/core';
import { DfScrollSpy, DfScrollSpyFragment, DfScrollSpyItem, DfScrollSpyMenu } from '@design-factory/angular/scrollspy';
import { DfSeparator } from '@design-factory/angular/separator';
import { SCROLLSPY_BODY } from './scrollspy.demo';

/**
 * Records every `activeChange` emission so e2e can assert the exact emission sequence, including
 * whether anything is emitted at initialization.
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

      <div dfScrollSpy #spy="dfScrollSpy" rootMargin="16px" (activeChange)="record($event)" class="scrollspy-content">
        <h4 dfScrollSpyFragment="nested-1">Item 1</h4>
        <p>{{ BODY }}</p>
        <h4 dfScrollSpyFragment="nested-2">Item 2</h4>
        <p>{{ BODY }}</p>
        <h4 dfScrollSpyFragment="nested-3">Item 3</h4>
        <p>{{ BODY }}</p>
      </div>
    </div>

    <!-- Emissions are rendered as text so the e2e can read the exact sequence.
         An empty emission is rendered as '(empty)' to make it visible. -->
    <div class="emission-log">emissions: {{ renderedEmissions() }}</div>
  `,
  styleUrls: ['./scrollspy.demo.scss'],
  imports: [DfScrollSpy, DfScrollSpyItem, DfScrollSpyFragment, DfScrollSpyMenu, DfSeparator]
})
export class ScrollspyActiveChange {
  readonly BODY = SCROLLSPY_BODY;

  private readonly emissions = signal<string[]>([]);

  readonly renderedEmissions = () =>
    this.emissions()
      .map((value) => value || '(empty)')
      .join('|');

  record(active: string): void {
    this.emissions.update((list) => [...list, active]);
  }
}
