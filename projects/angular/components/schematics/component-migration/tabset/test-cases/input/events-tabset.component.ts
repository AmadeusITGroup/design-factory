import { Component } from '@angular/core';
import { NgbNavModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-events-tabset',
  template: `
    <ul
      ngbNav
      #nav="ngbNav"
      class="nav-tabs"
      [(activeId)]="active"
      (navChange)="onTabChange($event.nextId)"
      (shown)="onShown($event)"
      [keyboard]="true"
      orientation="horizontal"
      roles="tablist"
    >
      <li ngbNavItem="profile" data-testid="profile-tab">
        <a ngbNavLink class="custom-link" (click)="active = 'profile'" ngbTooltip="Profile details">Profile</a>
        <ng-template ngbNavContent let-active>
          @if (active) {
            <app-profile />
          }
        </ng-template>
      </li>
      <li ngbNavItem="documents" (shown)="loadDocuments()">
        <a ngbNavLink>
          Documents
          <button type="button" class="btn-close" aria-label="Close" (click)="close('documents')"></button>
        </a>
        <ng-template ngbNavContent>Documents content</ng-template>
      </li>
      <li ngbNavItem="help">
        <a ngbNavLink>Help <a href="/help">more</a></a>
        <ng-template ngbNavContent>Help content</ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="nav"></div>
    <button type="button" (click)="nav.select('help')">Show help</button>

    <ul ngbNav #guarded="ngbNav" class="nav-tabs" (navChange)="beforeChange($event)" aria-label="Guarded">
      <li ngbNavItem="a">
        <a ngbNavLink>A</a>
        <ng-template ngbNavContent>A content</ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="guarded"></div>

    <ul ngbNav #simple="ngbNav" class="nav-tabs" (navChange)="changed()" aria-label="Simple">
      <li ngbNavItem="a">
        <a ngbNavLink>A</a>
        <ng-template ngbNavContent>A content</ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="simple"></div>
  `,
  imports: [NgbNavModule, NgbTooltipModule]
})
export class EventsTabsetComponent {
  active = 'profile';

  onTabChange(_id: string) {}
  onShown(_id: string) {}
  loadDocuments() {}
  close(_id: string) {}
  beforeChange(_event: unknown) {}
  changed() {}
}
