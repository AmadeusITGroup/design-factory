import { Component } from '@angular/core';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-label-quotes-tabset',
  template: `
    <ul ngbNav #nav="ngbNav" class="nav-tabs" aria-label="Label quotes">
      <li ngbNavItem="double">
        <a ngbNavLink>Say "hello"</a>
        <ng-template ngbNavContent>Double content</ng-template>
      </li>
      <li ngbNavItem="single">
        <a ngbNavLink>Bob's tab</a>
        <ng-template ngbNavContent>Single content</ng-template>
      </li>
      <li ngbNavItem="both">
        <a ngbNavLink>Bob's "best" tab</a>
        <ng-template ngbNavContent>Both content</ng-template>
      </li>
      <li ngbNavItem="entity">
        <a ngbNavLink>&quot;Quoted&quot; tab</a>
        <ng-template ngbNavContent>Entity content</ng-template>
      </li>
      <li ngbNavItem="double-expression">
        <a ngbNavLink>{{ "Total: " + count }}</a>
        <ng-template ngbNavContent>Double expression content</ng-template>
      </li>
      <li ngbNavItem="single-expression">
        <a ngbNavLink>{{ 'Total: ' + count }}</a>
        <ng-template ngbNavContent>Single expression content</ng-template>
      </li>
      <li ngbNavItem="both-expression">
        <a ngbNavLink>{{ "It's " + count }}</a>
        <ng-template ngbNavContent>Both expression content</ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="nav"></div>
  `,
  imports: [NgbNavModule]
})
export class LabelQuotesTabsetComponent {
  count = 3;
}
