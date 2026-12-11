import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DfIcon, ɵcircleInfo } from '@design-factory/angular/icon';
import { DfTabLink, DfTabSetNav } from '@design-factory/angular/tabset';

@Component({
  imports: [DfTabSetNav, DfTabLink, RouterLink, DfIcon],
  styleUrl: './tabset.fixture.scss',
  template: `
    <df-tabset-nav aria-label="Record">
      <a dfTabLink routerLink="summary" queryParamsHandling="merge"><df-icon [icon]="infoIcon" />Summary</a>
      <a dfTabLink routerLink="history" disabled><df-icon [icon]="infoIcon" />History</a>
      <a
        dfTabLink
        [routerLink]="['details']"
        [queryParams]="{ view: 'full' }"
        queryParamsHandling="merge"
        fragment="note"
        >Details</a
      >
    </df-tabset-nav>
  `
})
export class TabsetNav {
  readonly infoIcon = ɵcircleInfo;
}
