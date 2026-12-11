import { Component } from '@angular/core';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-skipped-tabset',
  template: `
    <ul ngbNav #pills="ngbNav" class="nav-pills">
      <li ngbNavItem="a">
        <a ngbNavLink>A</a>
        <ng-template ngbNavContent>A content</ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="pills"></div>

    <ul ngbNav #vertical="ngbNav" class="nav-tabs" orientation="vertical">
      <li ngbNavItem="a">
        <a ngbNavLink>A</a>
        <ng-template ngbNavContent>A content</ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="vertical"></div>

    <ul ngbNav class="nav-tabs" [(activeId)]="filter">
      <li ngbNavItem="all"><a ngbNavLink>All</a></li>
      <li ngbNavItem="open"><a ngbNavLink>Open</a></li>
    </ul>

    <ul ngbNav #partial="ngbNav" class="nav-tabs">
      <li ngbNavItem="a">
        <a ngbNavLink>A</a>
        <ng-template ngbNavContent>A content</ng-template>
      </li>
      <li ngbNavItem="b"><a ngbNavLink>B</a></li>
    </ul>
    <div [ngbNavOutlet]="partial"></div>

    <ul ngbNav #wrapped="ngbNav" class="nav-tabs">
      <div class="wrapper">
        <li ngbNavItem="a">
          <a ngbNavLink>A</a>
          <ng-template ngbNavContent>A content</ng-template>
        </li>
      </div>
    </ul>
    <div [ngbNavOutlet]="wrapped"></div>

    <ul ngbNav #custom="ngbNav" class="nav-tabs">
      <li ngbNavItem="a">
        <span class="label">A</span>
        <ng-template ngbNavContent>A content</ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="custom"></div>
  `,
  imports: [NgbNavModule]
})
export class SkippedTabsetComponent {
  filter = 'all';
}
