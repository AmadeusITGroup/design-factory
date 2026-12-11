import { NgClass, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-edge-tabset',
  template: `
    <ul ngbNav #first="ngbNav" class="nav" [ngClass]="{ 'nav-justified': wide }" [destroyOnHide]="true">
      <li ngbNavItem="a" domId="tab-a">
        <a ngbNavLink [attr.aria-label]="aLabel" aria-describedby="a-help" (keydown.enter)="noop()">A</a>
        <ng-template ngbNavContent>A content</ng-template>
      </li>
      <li [ngbNavItem]="'b'" [class.highlighted]="highlight">
        <button ngbNavLink type="button" class="nav-link btn-sm">B</button>
        <ng-template ngbNavContent>B content</ng-template>
      </li>
    </ul>
    <p>Between the nav and its panels</p>
    <section *ngIf="ready" [ngbNavOutlet]="first"></section>

    <h2 id="second-title">Second</h2>
    <ul ngbNav #second="ngbNav" class="nav-tabs" aria-labelledby="second-title">
      <li ngbNavItem="c" [destroyOnHide]="false">
        <a ngbNavLink [attr.aria-describedby]="cHelpId">C</a>
        <ng-template ngbNavContent>C content</ng-template>
      </li>
    </ul>
    <hr />
    <div [ngbNavOutlet]="second" class="tab-content mt-4"></div>
  `,
  imports: [NgbNavModule, NgClass, NgIf]
})
export class EdgeTabsetComponent {
  ready = true;
  wide = false;
  highlight = false;
  aLabel = 'A tab';
  cHelpId = 'c-help';

  noop() {}
}
