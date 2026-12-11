import { Component } from '@angular/core';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-outlet-tabset',
  template: `
    <ul ngbNav class="nav-tabs" aria-label="Without outlet">
      <li ngbNavItem="a">
        <a ngbNavLink>A</a>
        <ng-template ngbNavContent>A content</ng-template>
      </li>
    </ul>

    <ul ngbNav #multiple="ngbNav" class="nav-tabs" aria-label="Several outlets">
      <li ngbNavItem="a">
        <a ngbNavLink>A</a>
        <ng-template ngbNavContent>A content</ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="multiple"></div>
    <div [ngbNavOutlet]="multiple" class="d-print-block"></div>

    <ul ngbNav #extras="ngbNav" class="nav-tabs" aria-label="Extra items">
      <li ngbNavItem="a">
        <a ngbNavLink>A</a>
        <ng-template ngbNavContent>A content</ng-template>
      </li>
      <li class="ms-auto">
        <button type="button" class="btn btn-link" (click)="refresh()">Refresh</button>
      </li>
    </ul>
    <div [ngbNavOutlet]="extras" class="tab-content" paneRole="tabpanel" data-testid="panels"></div>
  `,
  imports: [NgbNavModule]
})
export class OutletTabsetComponent {
  refresh() {}
}
