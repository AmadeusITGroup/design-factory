import { Component } from '@angular/core';
// TODO(df-migration tabset.legacy-import): Legacy nav import remains for second-pass verification. Remove it after confirming no legacy ngbNav APIs need it.
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-skipped-tabset',
  template: `
    <!-- TODO(df-migration tabset.unsupported-variant): [human] This nav uses .nav-pills, which has no DF tabset equivalent. It was not migrated; choose a supported design with your designer. -->
    <ul ngbNav #pills="ngbNav" class="nav-pills">
      <li ngbNavItem="a">
        <a ngbNavLink>A</a>
        <ng-template ngbNavContent>A content</ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="pills"></div>

    <!-- TODO(df-migration tabset.unsupported-variant): [human] This nav uses vertical orientation, which has no DF tabset equivalent. It was not migrated; choose a supported design with your designer. -->
    <ul ngbNav #vertical="ngbNav" class="nav-tabs" orientation="vertical">
      <li ngbNavItem="a">
        <a ngbNavLink>A</a>
        <ng-template ngbNavContent>A content</ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="vertical"></div>

    <!-- TODO(df-migration tabset.no-content): [human] This nav was not migrated because some of its items have no ngbNavContent: it is used as a navigation or filter bar rather than tabs. Choose a suitable DF component. -->
    <ul ngbNav class="nav-tabs" [(activeId)]="filter">
      <li ngbNavItem="all"><a ngbNavLink>All</a></li>
      <li ngbNavItem="open"><a ngbNavLink>Open</a></li>
    </ul>

    <!-- TODO(df-migration tabset.no-content): [human] This nav was not migrated because some of its items have no ngbNavContent: it is used as a navigation or filter bar rather than tabs. Choose a suitable DF component. -->
    <ul ngbNav #partial="ngbNav" class="nav-tabs">
      <li ngbNavItem="a">
        <a ngbNavLink>A</a>
        <ng-template ngbNavContent>A content</ng-template>
      </li>
      <li ngbNavItem="b"><a ngbNavLink>B</a></li>
    </ul>
    <div [ngbNavOutlet]="partial"></div>

    <!-- TODO(df-migration tabset.non-canonical-structure): This nav was not migrated because its markup is not the canonical ngbNavItem > ngbNavLink + ngbNavContent structure. Migrate it manually to df-tabset or df-tabset-nav using the tabset migration guide. -->
    <ul ngbNav #wrapped="ngbNav" class="nav-tabs">
      <div class="wrapper">
        <li ngbNavItem="a">
          <a ngbNavLink>A</a>
          <ng-template ngbNavContent>A content</ng-template>
        </li>
      </div>
    </ul>
    <div [ngbNavOutlet]="wrapped"></div>

    <!-- TODO(df-migration tabset.non-canonical-structure): This nav was not migrated because its markup is not the canonical ngbNavItem > ngbNavLink + ngbNavContent structure. Migrate it manually to df-tabset or df-tabset-nav using the tabset migration guide. -->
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
