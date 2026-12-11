import { Component, ElementRef, viewChild, ViewChild } from '@angular/core';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-string-query-tabset',
  template: `
    <ul ngbNav #nav="ngbNav" class="nav-tabs" aria-label="String queries">
      <li ngbNavItem="one">
        <a ngbNavLink>One</a>
        <ng-template ngbNavContent>Content</ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="nav"></div>

    <ul ngbNav #required="ngbNav" class="nav-tabs" aria-label="Required query">
      <li ngbNavItem="two">
        <a ngbNavLink>Two</a>
        <ng-template ngbNavContent>Content</ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="required"></div>

    <ul ngbNav #unused="ngbNav" class="nav-tabs" aria-label="Not queried">
      <li ngbNavItem="three">
        <a ngbNavLink>Three</a>
        <ng-template ngbNavContent>Content</ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="unused"></div>
  `,
  imports: [NgbNavModule]
})
export class StringQueryTabsetComponent {
  signalNav = viewChild('nav', { read: ElementRef });
  requiredNav = viewChild.required('required', { read: ElementRef });

  @ViewChild('nav', { read: ElementRef }) decoratorNav?: ElementRef;
}
