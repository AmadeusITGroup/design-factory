import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { DfIcon, ɵcircleInfo } from '@design-factory/angular/icon';
import { DfTabLink, DfTabSetNav, DfTabSetNavPanel } from '@design-factory/angular/tabset';
import { DfEnvBanner } from '@design-factory/angular/topnav';

@Component({
  imports: [DfTabSetNav, DfTabLink, DfTabSetNavPanel, DfEnvBanner, RouterLink, RouterOutlet, DfIcon],
  styleUrl: './tabset.fixture.scss',
  template: `
    <df-tabset-nav aria-label="Record" alignment="justified" [panel]="contentPanel">
      <a dfTabLink id="record-summary" routerLink="summary" queryParamsHandling="merge"
        ><df-icon [icon]="infoIcon" />Summary</a
      >
      <a dfTabLink routerLink="history" disabled><df-icon [icon]="infoIcon" />History</a>
      <a dfTabLink [routerLink]="details">Details</a>
    </df-tabset-nav>
    <df-env-banner>Staging Environment</df-env-banner>
    <df-tabset-nav-panel #contentPanel id="record-panel">
      <router-outlet />
    </df-tabset-nav-panel>
  `
})
export class TabsetNavOutlet {
  readonly infoIcon = ɵcircleInfo;
  readonly details = inject(Router).createUrlTree(['details'], {
    relativeTo: inject(ActivatedRoute),
    queryParams: { view: 'full' },
    fragment: 'note'
  });
}
