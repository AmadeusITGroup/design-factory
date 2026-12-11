import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DfTabLink, DfTabSetNav } from '@design-factory/angular/tabset';

@Component({
  selector: 'df-demo-tabset-navigation-matching-details',
  imports: [DfTabSetNav, DfTabLink, RouterLink],
  template: `
    <df-tabset-nav aria-label="Record details">
      <a
        dfTabLink
        routerLink="./"
        [routerLinkActiveOptions]="{ exact: true }"
        queryParamsHandling="merge"
        preserveFragment
      >
        Notes
      </a>
      <a dfTabLink routerLink="activity" queryParamsHandling="merge" preserveFragment>Activity</a>
    </df-tabset-nav>
  `
})
export class Details {}
