import { Component } from '@angular/core';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap/nav';

@Component({
  imports: [NgbNavModule],
  styles: "@use '@design-factory/components-styles/topnav/env-banner';",
  styleUrl: './tabset.fixture.scss',
  template: `
    <ul ngbNav #nav="ngbNav" class="nav-tabs" aria-label="Record" [animation]="false">
      <li ngbNavItem="summary">
        <button ngbNavLink>
          <span class="label"><span class="fal fa-circle-info" aria-hidden="true"></span> Summary</span>
        </button>
        <ng-template ngbNavContent>Record summary.</ng-template>
      </li>
      <li ngbNavItem="history" [disabled]="true">
        <button ngbNavLink>
          <span class="label"><span class="fal fa-circle-info" aria-hidden="true"></span> History</span>
        </button>
        <ng-template ngbNavContent>Record history.</ng-template>
      </li>
      <li ngbNavItem="details">
        <button ngbNavLink>Details</button>
        <ng-template ngbNavContent>Record details.</ng-template>
      </li>
    </ul>
    <div class="df-env-banner">Staging Environment</div>
    <div [ngbNavOutlet]="nav"></div>
  `
})
export class LegacyTabsetOutlet {}
