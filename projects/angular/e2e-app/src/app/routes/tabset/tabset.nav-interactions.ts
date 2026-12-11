import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { DfTabLink, DfTabSetNav, DfTabSetNavPanel } from '@design-factory/angular/tabset';

@Component({
  imports: [DfTabSetNav, DfTabLink, DfTabSetNavPanel, RouterLink, RouterOutlet],
  styleUrl: './tabset.fixture.scss',
  template: `
    <button type="button" data-testid="before">Before</button>
    @if (showTabs()) {
      <df-tabset-nav aria-label="Record" [panel]="contentPanel">
        <a
          dfTabLink
          routerLink="summary"
          queryParamsHandling="merge"
          closable
          (closeRequested)="requestClose('summary')"
          >Summary</a
        >
        <a dfTabLink routerLink="history" disabled closable (closeRequested)="requestClose('history')">History</a>
        <a
          dfTabLink
          routerLink="details"
          queryParamsHandling="merge"
          closable
          (closeRequested)="requestClose('details')"
          >Details</a
        >
        <a dfTabLink routerLink="unlisted" queryParamsHandling="merge">More</a>
      </df-tabset-nav>
    }
    <df-tabset-nav-panel #contentPanel>
      <router-outlet />
    </df-tabset-nav-panel>
    <button type="button" data-testid="after">After</button>
    <button type="button" (click)="showTabs.set(!showTabs())">{{ showTabs() ? 'Hide tabs' : 'Show tabs' }}</button>
    <output data-testid="close-requests">{{ requests().join(',') }}</output>
  `
})
export class TabsetNavInteractions {
  readonly showTabs = signal(true);
  readonly requests = signal<string[]>([]);

  requestClose(id: string): void {
    this.requests.update((requests) => [...requests, id]);
  }
}
