import { Component } from '@angular/core';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap/nav';

@Component({
  imports: [NgbNavModule],
  styleUrl: './tabset.fixture.scss',
  template: `
    <button type="button" data-testid="before">Before</button>
    <ul ngbNav #nav="ngbNav" class="nav-tabs" aria-label="Record" [animation]="false">
      <li ngbNavItem="summary">
        <button ngbNavLink>Summary</button>
        <ng-template ngbNavContent>Record summary.</ng-template>
      </li>
      <li ngbNavItem="history" [disabled]="true">
        <button ngbNavLink>History</button>
        <ng-template ngbNavContent>Record history.</ng-template>
      </li>
      <li ngbNavItem="details">
        <button ngbNavLink>Details</button>
        <ng-template ngbNavContent
          ><label>Note <input value="Draft" /></label
        ></ng-template>
      </li>
      <li ngbNavItem="more">
        <button ngbNavLink>More</button>
        <ng-template ngbNavContent>More information.</ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="nav"></div>
    <button type="button" data-testid="after">After</button>
  `
})
export class LegacyTabsetInteractions {}
